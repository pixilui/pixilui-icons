/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-git-merge{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-merge *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-merge .a{animation:pxi-git-merge-a .8s}@keyframes pxi-git-merge-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.68);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}38%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-merge .l{animation:pxi-git-merge-l .8s}@keyframes pxi-git-merge-l{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}17%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{opacity:1}42%{stroke-dashoffset:0}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-merge .b{animation:pxi-git-merge-b .8s}@keyframes pxi-git-merge-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%,38%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(1.9px) scale(1.12)}80%{transform:translateX(-.4px) scale(.98)}}}.pxi-git-merge [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGitMerge = forwardRef(function IconGitMerge2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-git-merge", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-git-merge ${className}` : "pxi pxi-git-merge",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M6.25 8.25V15.75" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M6.25 8.25C6.25 12.1 9.4 14.75 14.6 14.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.5 5.5a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M3.5 18.5a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.7 14.75a2.9 2.9 0 1 1 5.8 0a2.9 2.9 0 1 1 -5.8 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconGitMerge
};
