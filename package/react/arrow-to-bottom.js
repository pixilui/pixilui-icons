/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-to-bottom{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-to-bottom *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-to-bottom .a{animation:pxi-arrow-to-bottom-a .9s}@keyframes pxi-arrow-to-bottom-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(0,-4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(0,1.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(-0px,-2.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translate(0,0.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translate(-0px,-0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-to-bottom .l{animation:pxi-arrow-to-bottom-l .9s}@keyframes pxi-arrow-to-bottom-l{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translate(0,2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(-0px,-0.4px)}62%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(0,1px)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowToBottom = forwardRef(function IconArrowToBottom2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-to-bottom", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-to-bottom ${className}` : "pxi pxi-arrow-to-bottom",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M19 20.75L5 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 3.25L12 16.25M17.25 11.25L12.64 15.86A0.9 0.9 0 0 1 11.36 15.86L6.75 11.25" })
        ]
      }
    )
  ] });
});
export {
  IconArrowToBottom
};
