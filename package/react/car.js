/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-car{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-car *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-car .c{animation:pxi-car-c .9s}@keyframes pxi-car-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(.8px)}20%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-2.4px) rotate(-3.5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(1px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-.6px) rotate(-1deg)}86%{transform:translateY(.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-car .w{animation:pxi-car-w .9s}@keyframes pxi-car-w{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-.7px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-car .h{animation:pxi-car-h .9s}@keyframes pxi-car-h{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.8)}68%{transform:scale(1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.8)}94%{transform:none}}}.pxi-car .c{transform-box:view-box;transform-origin:12px 18.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCar = forwardRef(function IconCar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-car", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-car ${className}` : "pxi pxi-car",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.25 11L5.9 6.3A3 3 0 0 1 8.7 4.25H15.3A3 3 0 0 1 18.1 6.3L19.75 11" }),
            /* @__PURE__ */ jsx("path", { d: "M2.5 13.75A2.75 2.75 0 0 1 5.25 11L18.75 11A2.75 2.75 0 0 1 21.5 13.75L21.5 15.5A2.75 2.75 0 0 1 18.75 18.25L5.25 18.25A2.75 2.75 0 0 1 2.5 15.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M6.1 14.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.4 14.6L6.41 14.6" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M17.3 14.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.6 14.6L17.61 14.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M5.25 18.25V20.25M18.75 18.25V20.25" })
        ]
      }
    )
  ] });
});
export {
  IconCar
};
