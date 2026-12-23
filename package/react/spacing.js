/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-spacing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-spacing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spacing .m{animation:pxi-spacing-m .9s}@keyframes pxi-spacing-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.15,1)}32%{transform:scale(.15,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.22,1)}74%{transform:scale(.97,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spacing .a{animation:pxi-spacing-a .9s}@keyframes pxi-spacing-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(6px)}34%{transform:translateX(6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(-1.6px)}76%{transform:translateX(.3px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spacing .b{animation:pxi-spacing-b .9s}@keyframes pxi-spacing-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-6px)}34%{transform:translateX(-6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(1.6px)}76%{transform:translateX(-.3px)}90%{transform:none}}}.pxi-spacing .m{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSpacing = forwardRef(function IconSpacing2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-spacing", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-spacing ${className}` : "pxi pxi-spacing",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 3.5V20.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M21 3.5V20.5" }),
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M7 12H17" }),
            /* @__PURE__ */ jsx("path", { d: "M9.25 9.25L6.92 11.58A0.6 0.6 0 0 0 6.92 12.42L9.25 14.75" }),
            /* @__PURE__ */ jsx("path", { d: "M14.75 9.25L17.08 11.58A0.6 0.6 0 0 1 17.08 12.42L14.75 14.75" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconSpacing
};
