/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-git-revert{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-revert *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-revert .n{animation:pxi-git-revert-n 1.1s}@keyframes pxi-git-revert-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(1.4px)}24%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(-6.4px) rotate(-180deg)}66%{transform:translateX(-6.4px) rotate(-180deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:translateX(0) rotate(-360deg)}100%{transform:rotate(-360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-revert .c{animation:pxi-git-revert-c 1.1s}@keyframes pxi-git-revert-c{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-revert .h{animation:pxi-git-revert-h 1.1s}@keyframes pxi-git-revert-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateX(4px);opacity:0}34%{transform:translateX(4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}58%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-revert .l{animation:pxi-git-revert-l 1.1s}@keyframes pxi-git-revert-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(-.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-git-revert [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGitRevert = forwardRef(function IconGitRevert2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-git-revert", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-git-revert ${className}` : "pxi pxi-git-revert",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2.25 17.5H8.75M15.25 17.5H21.75" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M8.75 17.5a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 1 1 -6.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M18.5 11V9.25A4 4 0 0 0 14.5 5.25H6.25" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M8.3 2.45L5.78 4.97A0.4 0.4 0 0 0 5.78 5.53L8.3 8.05" })
        ]
      }
    )
  ] });
});
export {
  IconGitRevert
};
