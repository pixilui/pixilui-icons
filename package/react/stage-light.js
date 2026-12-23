/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-stage-light{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stage-light *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stage-light .l{animation:pxi-stage-light-l 1.2s}@keyframes pxi-stage-light-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(-21deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stage-light .r{animation:pxi-stage-light-r 1.2s}@keyframes pxi-stage-light-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(1,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-stage-light .l{transform-box:view-box;transform-origin:12px 2.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStageLight = forwardRef(function IconStageLight2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-stage-light", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-stage-light ${className}` : "pxi pxi-stage-light",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M5.5 2.5H18.5" }),
          /* @__PURE__ */ jsxs("g", { className: "l", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.2 5.97A1.6 1.6 0 0 1 9.76 4.75L14.24 4.75A1.6 1.6 0 0 1 15.8 5.97L16.89 10.52A1.2 1.2 0 0 1 15.73 12L8.27 12A1.2 1.2 0 0 1 7.11 10.52Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 2.5V4.75" }),
            /* @__PURE__ */ jsx("path", { className: "r", d: "M12 15.25V20.5" }),
            /* @__PURE__ */ jsx("path", { className: "r", d: "M7.75 15L5.75 20" }),
            /* @__PURE__ */ jsx("path", { className: "r", d: "M16.25 15L18.25 20" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconStageLight
};
