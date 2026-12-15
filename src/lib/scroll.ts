/**
 * Go to an in-page target: smooth scroll (Lenis when it runs), then move focus there so keyboard and
 * screen-reader users continue from the target (critique F6). Used by SmoothScroll and the mobile menu.
 */
export function goTo(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;
  history.pushState(null, "", `#${id}`);
  const focus = () => {
    if (!target.matches("a,button,input,select,textarea,[tabindex]")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };
  if (window.__lenis) {
    // force: the mobile menu stops Lenis while it is open
    window.__lenis.scrollTo(target, { force: true, onComplete: focus });
  } else {
    target.scrollIntoView({ block: "start" });
    focus();
  }
  return true;
}
