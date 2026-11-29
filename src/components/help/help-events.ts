/** Lets any screen open the Help guide (optionally at a given step) without prop drilling. */
export const OPEN_GUIDE_EVENT = "velqora:open-help-guide";

export function openHelpGuide(step?: string) {
  window.dispatchEvent(new CustomEvent<{ step?: string }>(OPEN_GUIDE_EVENT, { detail: { step } }));
}
