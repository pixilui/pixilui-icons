/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-navigate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-navigate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-navigate .n{animation:pxi-navigate-n .9s}@keyframes pxi-navigate-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-28deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(1.5px) rotate(0deg) scale(1.05,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-2.8px) scale(.95,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:translateY(.2px)}}}.pxi-navigate .n{transform-box:view-box;transform-origin:12px 13.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNavigate = forwardRef(function IconNavigate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-navigate", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-navigate ${className}` : "pxi pxi-navigate",
        children: /* @__PURE__ */ jsx("path", { className: "n", d: "M10.72 5.32A1.4 1.4 0 0 1 13.28 5.32L18.69 17.31A1.4 1.4 0 0 1 16.83 19.15L12.68 17.22A1.6 1.6 0 0 0 11.32 17.22L7.17 19.15A1.4 1.4 0 0 1 5.31 17.31Z" })
      }
    )
  ] });
});
export {
  IconNavigate
};
