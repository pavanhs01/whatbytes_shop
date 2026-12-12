export const MAX_TOASTS = 3;
export const TOAST_DURATION_MS = 2500;

let nextId = 1;

export function createToast(message) {
  const id = nextId;
  nextId += 1;
  return { id, message };
}

/** Adds a toast and keeps only the most recent `max` toasts on screen. */
export function pushToast(list, toast, max = MAX_TOASTS) {
  return [...list, toast].slice(-max);
}

export function removeToast(list, id) {
  return list.filter((toast) => toast.id !== id);
}
