// Fails when a class used in src/components generates no CSS, for example because of a typo.
import { readFileSync } from 'node:fs';
import { glob } from 'node:fs/promises';
import path from 'node:path';
import { __unstable__loadDesignSystem as loadDesignSystem } from '@tailwindcss/node';
import postcss from 'postcss';
import ts from 'typescript';

const ALLOWED = [
  /^(group|peer)(\/|$)/,
  // Names that projects can target in their own CSS.
  /^logo-sub-head$/,
  /^card-tag$/,
  /^(arrow-1|arrow-2|download-icon|external-link-icon)$/,
];

const CLASS_FUNCTIONS = ['cn', 'cva', 'clsx', 'twMerge'];
const isClassProp = (name) => /^class$|class(Name|Names)$/i.test(name);

const root = path.resolve(import.meta.dirname, '..');
const posix = (file) => file.replaceAll('\\', '/');

// Class names written by hand in our CSS, such as undp-link.
const cssClasses = new Set();
for await (const file of glob('src/styles/*.css', { cwd: root })) {
  postcss.parse(readFileSync(path.join(root, file), 'utf8')).walkRules((rule) => {
    for (const [, name] of rule.selector.matchAll(/\.([\w-]+)/g)) cssClasses.add(name);
  });
}

// Every place a class is used: class name -> ["file:line"].
const used = new Map();

function collectFile(file) {
  const source = ts.createSourceFile(
    file,
    readFileSync(path.join(root, file), 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const constants = new Map();
  const seen = new Set();

  const addText = (node, text) => {
    const { line } = source.getLineAndCharacterOfPosition(node.getStart());
    for (const name of text.split(/\s+/).filter(Boolean)) {
      const places = used.get(name) ?? new Set();
      used.set(name, places.add(`${posix(file)}:${line + 1}`));
    }
  };

  // Collects the strings an expression can evaluate to, and skips the ones it only compares.
  const collect = (node) => {
    if (!node || seen.has(node)) return;
    seen.add(node);

    if (ts.isStringLiteralLike(node)) addText(node, node.text);
    else if (ts.isTemplateExpression(node)) {
      // A word that touches ${} is only a part of a class.
      addText(node, node.head.text.replace(/\S+$/, ''));
      node.templateSpans.forEach(({ expression, literal }) => {
        collect(expression);
        const isLast = ts.isTemplateTail(literal);
        const text = literal.text.replace(/^\S+/, '');
        addText(node, isLast ? text : text.replace(/\S+$/, ''));
      });
    } else if (ts.isConditionalExpression(node)) {
      collect(node.whenTrue);
      collect(node.whenFalse);
    } else if (ts.isBinaryExpression(node)) {
      const operator = node.operatorToken.kind;
      if (operator === ts.SyntaxKind.AmpersandAmpersandToken) collect(node.right);
      else if (
        [
          ts.SyntaxKind.BarBarToken,
          ts.SyntaxKind.QuestionQuestionToken,
          ts.SyntaxKind.PlusToken,
        ].includes(operator)
      ) {
        collect(node.left);
        collect(node.right);
      }
    } else if (ts.isObjectLiteralExpression(node)) {
      node.properties.forEach((property) => {
        if (ts.isPropertyAssignment(property)) collect(property.initializer);
        else if (ts.isShorthandPropertyAssignment(property)) collect(property.name);
        else if (ts.isSpreadAssignment(property)) collect(property.expression);
      });
    } else if (ts.isArrayLiteralExpression(node)) node.elements.forEach(collect);
    else if (ts.isArrowFunction(node)) collect(node.body);
    else if (ts.isBlock(node)) {
      node.statements.filter(ts.isReturnStatement).forEach((s) => collect(s.expression));
    } else if (ts.isIdentifier(node)) collect(constants.get(node.text));
    else if (ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) {
      collect(node.expression);
    } else if (ts.isCallExpression(node)) {
      // Maps of classes are also passed to helpers, so follow names but not plain strings.
      node.arguments.filter(ts.isIdentifier).forEach(collect);
    } else if (
      ts.isParenthesizedExpression(node) ||
      ts.isAsExpression(node) ||
      ts.isSatisfiesExpression(node) ||
      ts.isNonNullExpression(node) ||
      ts.isJsxExpression(node)
    ) {
      collect(node.expression);
    }
  };

  const collectCva = ([base, config]) => {
    collect(base);
    if (!config || !ts.isObjectLiteralExpression(config)) return;
    for (const { name, initializer } of config.properties) {
      if (name.getText() === 'variants') collect(initializer);
      // The class key of a compound variant is picked up by visit().
    }
  };

  const findConstants = (node) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
      constants.set(node.name.text, node.initializer);
    }
    ts.forEachChild(node, findConstants);
  };

  const visit = (node) => {
    if (ts.isJsxAttribute(node) && isClassProp(node.name.getText())) collect(node.initializer);
    else if (ts.isPropertyAssignment(node) && isClassProp(node.name.getText())) {
      collect(node.initializer);
    } else if (ts.isCallExpression(node)) {
      const name = node.expression.getText();
      if (name === 'cva') collectCva(node.arguments);
      else if (CLASS_FUNCTIONS.includes(name)) node.arguments.forEach(collect);
    }
    ts.forEachChild(node, visit);
  };

  findConstants(source);
  visit(source);
}

for await (const file of glob('src/components/**/*.tsx', { cwd: root })) {
  if (!file.endsWith('.test.tsx')) collectFile(file);
}

const css = readFileSync(path.join(root, 'src/index.css'), 'utf8');
const designSystem = await loadDesignSystem(css, { base: path.join(root, 'src') });

// Classes that only mark an element for another class, such as card-img in [&_.card-img]:w-full or [&:has(+.card-img)]:pb-0.
const markers = new Set([...used.keys()].flatMap((name) => name.match(/(?<=\[&_\.|\+\.)[\w-]+/g) ?? []));

const names = [...used.keys()].filter(
  (name) =>
    !cssClasses.has(name) && !markers.has(name) && !ALLOWED.some((allowed) => allowed.test(name)),
);
const generated = designSystem.candidatesToCss(names);
const missing = names.filter((_, index) => !generated[index]).sort();

if (missing.length > 0) {
  console.error(`${missing.length} of ${used.size} classes generate no CSS:\n`);
  for (const name of missing) {
    console.error(`  ${name}\n    ${[...used.get(name)].join('\n    ')}`);
  }
  process.exit(1);
}
console.info(`All ${used.size} classes generate CSS.`);
