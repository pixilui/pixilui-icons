/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-minimize{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-minimize *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minimize .tl{animation:pxi-minimize-tl .75s}@keyframes pxi-minimize-tl{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(-1.4px,-1.4px)}32%{transform:translate(-1.4px,-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translate(1.9px,1.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translate(-0.4px,-0.4px)}90%{transform:translate(0,0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minimize .tr{animation:pxi-minimize-tr .75s}@keyframes pxi-minimize-tr{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(1.4px,-1.4px)}32%{transform:translate(1.4px,-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translate(-1.9px,1.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translate(0.4px,-0.4px)}90%{transform:translate(0,0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minimize .br{animation:pxi-minimize-br .75s}@keyframes pxi-minimize-br{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(1.4px,1.4px)}32%{transform:translate(1.4px,1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translate(-1.9px,-1.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translate(0.4px,0.4px)}90%{transform:translate(0,0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minimize .bl{animation:pxi-minimize-bl .75s}@keyframes pxi-minimize-bl{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(-1.4px,1.4px)}32%{transform:translate(-1.4px,1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translate(1.9px,-1.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translate(-0.4px,0.4px)}90%{transform:translate(0,0)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMinimize = forwardRef(function IconMinimize2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-minimize", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-minimize ${className}` : "pxi pxi-minimize",
        children: [
          /* @__PURE__ */ jsx("path", { className: "tl", d: "M8.75 3.25L8.75 5.75A3 3 0 0 1 5.75 8.75L3.25 8.75" }),
          /* @__PURE__ */ jsx("path", { className: "tr", d: "M15.25 3.25L15.25 5.75A3 3 0 0 0 18.25 8.75L20.75 8.75" }),
          /* @__PURE__ */ jsx("path", { className: "br", d: "M15.25 20.75L15.25 18.25A3 3 0 0 1 18.25 15.25L20.75 15.25" }),
          /* @__PURE__ */ jsx("path", { className: "bl", d: "M8.75 20.75L8.75 18.25A3 3 0 0 0 5.75 15.25L3.25 15.25" })
        ]
      }
    )
  ] });
});
export {
  IconMinimize
};
