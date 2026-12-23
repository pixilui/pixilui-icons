/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-shoe{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shoe *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shoe .s{animation:pxi-shoe-s 1s}@keyframes pxi-shoe-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1px) rotate(30deg)}24%{transform:translateY(-1px) rotate(30deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-1.6px) rotate(-10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.5px) rotate(0deg) scale(1.05,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.5px) scale(.98,1.04)}84%{transform:none}}}.pxi-shoe .s{transform-box:view-box;transform-origin:18px 19px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconShoe = forwardRef(function IconShoe2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-shoe", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-shoe ${className}` : "pxi pxi-shoe",
        children: /* @__PURE__ */ jsxs("g", { className: "s", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 7.5C5 8.75 7 8.5 8.5 6.5L13 11.75C14 12.9 15.3 13.5 16.9 13.5C19.75 13.5 21.5 14.75 21.5 17V17.75A1.25 1.25 0 0 1 20.25 19H5.25A2.5 2.5 0 0 1 2.75 16.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2.75 15.5H21.2M10.75 12L12.25 10.75M8.6 9.75L10.2 8.4" })
        ] })
      }
    )
  ] });
});
export {
  IconShoe
};
