export const TERMINAL_OPEN_EVENT = "terminal:open";

/** Open the floating terminal from anywhere, optionally running a command. */
export function openTerminal(command?: string) {
  window.dispatchEvent(
    new CustomEvent(TERMINAL_OPEN_EVENT, { detail: { command } })
  );
}
