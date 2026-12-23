/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-git-compare{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-compare *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-compare .a{animation:pxi-git-compare-a .8s}@keyframes pxi-git-compare-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}44%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-compare .b{animation:pxi-git-compare-b .8s}@keyframes pxi-git-compare-b{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{stroke-dashoffset:-1;opacity:1}24.1%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}29%{opacity:1}56%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-compare .u{animation:pxi-git-compare-u .8s}@keyframes pxi-git-compare-u{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(2.4px);opacity:0}15%,32%{transform:translateX(-3px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{opacity:1}48%{transform:translateX(1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-compare .v{animation:pxi-git-compare-v .8s}@keyframes pxi-git-compare-v{0%,8%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateX(-2.4px);opacity:0}23%,44%{transform:translateX(3px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{opacity:1}60%{transform:translateX(-1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateX(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-compare .d{animation:pxi-git-compare-d .8s}@keyframes pxi-git-compare-d{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(.9px) scale(1.08)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-compare .c{animation:pxi-git-compare-c .8s}@keyframes pxi-git-compare-c{0%,56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(-.9px) scale(1.08)}90%{transform:none}}}.pxi-git-compare [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGitCompare = forwardRef(function IconGitCompare2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-git-compare", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-git-compare ${className}` : "pxi pxi-git-compare",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M5.75 16V8.75A3.5 3.5 0 0 1 9.25 5.25H12.25" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M9.75 2.5L12.01 4.76A0.7 0.7 0 0 1 12.01 5.74L9.75 8" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M18.25 8V15.25A3.5 3.5 0 0 1 14.75 18.75H11.75" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M14.25 16L11.99 18.26A0.7 0.7 0 0 0 11.99 19.24L14.25 21.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M15.5 5.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconGitCompare
};
