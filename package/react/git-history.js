/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-git-history{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-history *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-history .r{animation:pxi-git-history-r 1.15s}@keyframes pxi-git-history-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-372deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(-356deg)}92%{transform:rotate(-360deg)}100%{transform:rotate(-360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-history .k{animation:pxi-git-history-k 1.15s}@keyframes pxi-git-history-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-.8px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(3.4px);opacity:0}33%{transform:translateY(-3.6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}64%{transform:translateY(.8px)}82%{transform:none}}}.pxi-git-history .r{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGitHistory = forwardRef(function IconGitHistory2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-git-history", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsxs(
      "svg",
      {
        ref,
        viewBox: "0 0 24 24",
        width: size,
        height: size,
        fill: "none",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": named ? void 0 : true,
        role: named ? "img" : void 0,
        ...props,
        "data-pxi-still": still ? "" : void 0,
        className: className ? `pxi pxi-git-history ${className}` : "pxi pxi-git-history",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.99 7.38A9.25 9.25 0 1 1 3.31 15.16" }),
            /* @__PURE__ */ jsx("path", { d: "M3.4 3.6V7.1A.8 .8 0 0 0 4.2 7.9H7.7" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.4 12a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 6.9V9.4M12 14.6V17.1" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconGitHistory
};
