/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-split{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-split *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-split .s{animation:pxi-arrow-split-s .9s}@keyframes pxi-arrow-split-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:linear}19%{opacity:1}28%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-split .a{animation:pxi-arrow-split-a .9s}@keyframes pxi-arrow-split-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,27%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-split .b{animation:pxi-arrow-split-b .9s}@keyframes pxi-arrow-split-b{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,27%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-split .l{animation:pxi-arrow-split-l .9s}@keyframes pxi-arrow-split-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translate(-1px,-6px);opacity:0}15%,38%{transform:translate(7px,12px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}64%{transform:translate(-1px,-1.8px) scale(1.12)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-split .r{animation:pxi-arrow-split-r .9s}@keyframes pxi-arrow-split-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translate(1px,-6px);opacity:0}15%,38%{transform:translate(-7px,12px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}64%{transform:translate(1px,-1.8px) scale(1.12)}84%{transform:none}}}.pxi-arrow-split [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowSplit = forwardRef(function IconArrowSplit2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-split", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-split ${className}` : "pxi pxi-arrow-split",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M12 21.25V16.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M12 16.5C12 11 5 12.5 5 5" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M12 16.5C12 11 19 12.5 19 5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M1.75 6.75L4.36 4.14A0.9 0.9 0 0 1 5.64 4.14L8.25 6.75" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M15.75 6.75L18.36 4.14A0.9 0.9 0 0 1 19.64 4.14L22.25 6.75" })
        ]
      }
    )
  ] });
});
export {
  IconArrowSplit
};
