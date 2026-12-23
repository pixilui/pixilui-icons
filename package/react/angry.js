/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-angry{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-angry *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-angry .f{animation:pxi-angry-f 1s}@keyframes pxi-angry-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.2px) scale(.97);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(.8px) scale(1.04,.95);animation-timing-function:ease-in-out}40%{transform:translateX(-1.4px) rotate(-3deg);animation-timing-function:ease-in-out}48%{transform:translateX(1.4px) rotate(3deg);animation-timing-function:ease-in-out}56%{transform:translateX(-1.4px) rotate(-3deg);animation-timing-function:ease-in-out}64%{transform:translateX(1px) rotate(2deg);animation-timing-function:ease-in-out}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-angry .a{animation:pxi-angry-a 1s}@keyframes pxi-angry-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.6px) rotate(-34deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(1.1px) rotate(8deg)}66%{transform:translateY(1.1px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-angry .b{animation:pxi-angry-b 1s}@keyframes pxi-angry-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.6px) rotate(34deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(1.1px) rotate(-8deg)}66%{transform:translateY(1.1px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-angry .m{animation:pxi-angry-m 1s}@keyframes pxi-angry-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.7,.5);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:scale(1.15,1.3)}66%{transform:scale(1.15,1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-angry .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAngry = forwardRef(function IconAngry2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-angry", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-angry ${className}` : "pxi pxi-angry",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7 8.4L10.25 9.9" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17 8.4L13.75 9.9" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M8.25 16.5A4.75 4.75 0 0 1 15.75 16.5" })
        ] })
      }
    )
  ] });
});
export {
  IconAngry
};
