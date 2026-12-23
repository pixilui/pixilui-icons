/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-glasses{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-glasses *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-glasses .g{animation:pxi-glasses-g 1.05s}@keyframes pxi-glasses-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(3.6px) rotate(-9deg)}40%{transform:translateY(3.6px) rotate(-9deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-2px) rotate(4deg) scale(1.03)}74%{transform:translateY(.4px) rotate(-1deg)}90%{transform:none}}}.pxi-glasses .g{transform-box:view-box;transform-origin:12px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGlasses = forwardRef(function IconGlasses2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-glasses", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-glasses ${className}` : "pxi pxi-glasses",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.6 14.5a3.9 3.9 0 1 1 7.8 0a3.9 3.9 0 1 1 -7.8 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M13.6 14.5a3.9 3.9 0 1 1 7.8 0a3.9 3.9 0 1 1 -7.8 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M10.25 13.6A2.6 2.6 0 0 1 13.75 13.6M2.75 13.5L4.5 7A2 2 0 0 1 6.4 5.5H7M21.25 13.5L19.5 7A2 2 0 0 0 17.6 5.5H17" })
        ] })
      }
    )
  ] });
});
export {
  IconGlasses
};
