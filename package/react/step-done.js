/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-step-done{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-step-done *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-done .c{animation:pxi-step-done-c .5s}@keyframes pxi-step-done-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-1.8px)}65%{transform:translateY(.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-done .l{animation:pxi-draw .24s cubic-bezier(.23,1,.32,1) calc(var(--i)*90ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-done .k{animation:pxi-redraw .7s linear}[data-state=done] .pxi-step-done .k{animation:pxi-draw .32s cubic-bezier(.23,1,.32,1) .2s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}}.pxi-step-done .l,.pxi-step-done .k{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStepDone = forwardRef(function IconStepDone2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-step-done", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-step-done ${className}` : "pxi pxi-step-done",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7.75 3.45A1.7 1.7 0 0 1 9.45 1.75L13.05 1.75A1.7 1.7 0 0 1 14.75 3.45L14.75 3.8A1.7 1.7 0 0 1 13.05 5.5L9.45 5.5A1.7 1.7 0 0 1 7.75 3.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M7.25 11L15 11" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M7.25 15L10.5 15" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.75 3.5H7.25A4 4 0 0 0 3.25 7.5V17.5A4 4 0 0 0 7.25 21.5H10.25M14.75 3.5H15.25A4 4 0 0 1 19.25 7.5V13" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M13.5 19.4L15.71 21.48A0.4 0.4 0 0 0 16.27 21.46L21 16.5" })
        ]
      }
    )
  ] });
});
export {
  IconStepDone
};
