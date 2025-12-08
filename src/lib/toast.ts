type ToastType = 'success' | 'error' | 'info';
type ToastListener = (message: string, type: ToastType) => void;

let listener: ToastListener | null = null;

export const toast = {
  success: (msg: string) => listener?.(msg, 'success'),
  error: (msg: string) => listener?.(msg, 'error'),
  info: (msg: string) => listener?.(msg, 'info'),
  // Allow UI component to register as the handler
  subscribe: (l: ToastListener) => {
    listener = l;
    return () => { listener = null; };
  }
};
