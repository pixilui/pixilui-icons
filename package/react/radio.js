/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-radio{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-radio *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radio .r{animation:pxi-radio-r 1s}@keyframes pxi-radio-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(1.03,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-1px) rotate(-2deg) scale(.99,1.04)}34%{transform:scale(1.03,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-1px) rotate(2deg) scale(.99,1.04)}58%{transform:scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radio .a{animation:pxi-radio-a 1s}@keyframes pxi-radio-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radio .d{animation:pxi-radio-d 1s}@keyframes pxi-radio-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(250deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radio .n{animation:pxi-radio-n 1s}@keyframes pxi-radio-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateX(1.6px) scale(.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(-.6px) scale(1.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-radio .r{transform-box:view-box;transform-origin:12px 20.75px}.pxi-radio .d{transform-box:view-box;transform-origin:8.25px 14.1px}.pxi-radio .a{transform-box:view-box;transform-origin:6.5px 7.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRadio = forwardRef(function IconRadio2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-radio", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-radio ${className}` : "pxi pxi-radio",
        children: /* @__PURE__ */ jsxs("g", { className: "r", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.5 11.5A4 4 0 0 1 6.5 7.5L17.5 7.5A4 4 0 0 1 21.5 11.5L21.5 16.75A4 4 0 0 1 17.5 20.75L6.5 20.75A4 4 0 0 1 2.5 16.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.5 7.5L16.5 3" }),
          /* @__PURE__ */ jsx("path", { d: "M5.35 14.1a2.9 2.9 0 1 1 5.8 0a2.9 2.9 0 1 1 -5.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M8.25 11.9V13.4" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M14.5 12H18" }),
          /* @__PURE__ */ jsx("path", { d: "M14.5 16.25H18" })
        ] })
      }
    )
  ] });
});
export {
  IconRadio
};
