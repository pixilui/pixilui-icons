/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-diffusion{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-diffusion *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-diffusion .n{animation:pxi-diffusion-n 1.2s}@keyframes pxi-diffusion-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateY(3px) rotate(-60deg) scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(4px) rotate(50deg) scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(2px) rotate(-20deg) scale(1.19);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-diffusion .h{animation:pxi-diffusion-h 1.2s}@keyframes pxi-diffusion-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(1,.1);opacity:0}40%{transform:scale(1,.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}74%{transform:translateY(-.4px) scale(1,1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}93%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-diffusion .f{animation:pxi-diffusion-f 1.2s}@keyframes pxi-diffusion-f{0%{animation-timing-function:ease-in-out}10%{transform:translateX(-.5px);animation-timing-function:ease-in-out}20%{transform:translateX(.5px);animation-timing-function:ease-in-out}30%{transform:translateX(-.5px);animation-timing-function:ease-in-out}40%{transform:translateX(.5px);animation-timing-function:ease-in-out}50%{transform:none}100%{transform:none}}}.pxi-diffusion .n{transform-box:view-box;transform-origin:11px 11px}.pxi-diffusion .h{transform-box:view-box;transform-origin:12px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDiffusion = forwardRef(function IconDiffusion2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-diffusion", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-diffusion ${className}` : "pxi pxi-diffusion",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsxs("g", { className: "n", children: [
            /* @__PURE__ */ jsx("path", { d: "M6.6 7a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.9 7L6.91 7" }),
            /* @__PURE__ */ jsx("path", { d: "M10.1 6.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10.4 6.4L10.41 6.4" }),
            /* @__PURE__ */ jsx("path", { d: "M7.1 11.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.4 11.1L7.41 11.1" }),
            /* @__PURE__ */ jsx("path", { d: "M10.7 10.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11 10.6L11.01 10.6" }),
            /* @__PURE__ */ jsx("path", { d: "M14.7 6.8a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15 6.8L15.01 6.8" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M3.6 18.2L7.64 14.83A1.2 1.2 0 0 1 9.17 14.82L10.67 16.04A1.2 1.2 0 0 0 12.36 15.87L15.18 12.41A1.2 1.2 0 0 1 16.94 12.3L20.8 16" })
        ]
      }
    )
  ] });
});
export {
  IconDiffusion
};
