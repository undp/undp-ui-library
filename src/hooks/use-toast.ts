import type React from 'react';
import { useSyncExternalStore } from 'react';

import type { ToastActionElementType, ToastPropsType } from '@/components/ui/toast';

const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;

type ToasterToastType = ToastPropsType & {
  id: string;
  /** Short heading of the message. */
  title?: React.ReactNode;
  /** Text under the title. */
  description?: React.ReactNode;
  /** A `ToastAction` button, such as "Undo". */
  action?: ToastActionElementType;
};

const ACTION_TYPES = {
  ADD_TOAST: 'ADD_TOAST',
  UPDATE_TOAST: 'UPDATE_TOAST',
  DISMISS_TOAST: 'DISMISS_TOAST',
  REMOVE_TOAST: 'REMOVE_TOAST',
} as const;

let count = 0;

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

type ActionNamesType = typeof ACTION_TYPES;

type ToastActionType =
  | {
      type: ActionNamesType['ADD_TOAST'];
      toast: ToasterToastType;
    }
  | {
      type: ActionNamesType['UPDATE_TOAST'];
      toast: Partial<ToasterToastType>;
    }
  | {
      type: ActionNamesType['DISMISS_TOAST'];
      toastId?: ToasterToastType['id'];
    }
  | {
      type: ActionNamesType['REMOVE_TOAST'];
      toastId?: ToasterToastType['id'];
    };

interface StateType {
  toasts: ToasterToastType[];
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>();

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return;
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);

    dispatch({
      type: 'REMOVE_TOAST',
      toastId,
    });
  }, TOAST_REMOVE_DELAY);

  toastTimeouts.set(toastId, timeout);
};

export const reducer = (state: StateType, action: ToastActionType): StateType => {
  switch (action.type) {
    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      };

    case 'UPDATE_TOAST':
      return {
        ...state,
        toasts: state.toasts.map((item) =>
          item.id === action.toast.id ? { ...item, ...action.toast } : item,
        ),
      };

    case 'DISMISS_TOAST': {
      const { toastId } = action;
      if (toastId) {
        addToRemoveQueue(toastId);
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id);
        });
      }

      return {
        ...state,
        toasts: state.toasts.map((item) =>
          item.id === toastId || toastId === undefined
            ? {
                ...item,
                open: false,
              }
            : item,
        ),
      };
    }
    case 'REMOVE_TOAST':
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        };
      }
      return {
        ...state,
        toasts: state.toasts.filter((item) => item.id !== action.toastId),
      };
    default:
      return { ...state };
  }
};

const listeners = new Set<() => void>();

const EMPTY_STATE: StateType = { toasts: [] };
let memoryState: StateType = EMPTY_STATE;

function dispatch(action: ToastActionType) {
  memoryState = reducer(memoryState, action);
  listeners.forEach((listener) => {
    listener();
  });
}

type ToastType = Omit<ToasterToastType, 'id'>;

/** Shows a message in the `Toaster`. It gives back `dismiss` to close the message and `update` to change it. */
function toast({ ...props }: ToastType) {
  const id = genId();

  const update = (props: ToasterToastType) =>
    dispatch({
      type: 'UPDATE_TOAST',
      toast: { ...props, id },
    });
  const dismiss = () => dispatch({ type: 'DISMISS_TOAST', toastId: id });

  dispatch({
    type: 'ADD_TOAST',
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
        props.onOpenChange?.(open);
      },
    },
  });

  return {
    id,
    dismiss,
    update,
  };
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** Gives the messages that are in the `Toaster`, with `toast` to show a message and `dismiss` to close one or all of them. */
function useToast() {
  const state = useSyncExternalStore(
    subscribe,
    () => memoryState,
    () => EMPTY_STATE,
  );

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: 'DISMISS_TOAST', toastId }),
  };
}

export { toast, useToast };
