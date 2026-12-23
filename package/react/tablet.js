/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tablet{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tablet *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tablet .t{animation:pxi-tablet-t .95s}@keyframes pxi-tablet-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-95deg) scale(.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:rotate(-90deg) scale(1)}52%{transform:rotate(-90deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}95%{transform:none}}}.pxi-tablet .t{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTablet = forwardRef(function IconTablet2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tablet", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tablet ${className}` : "pxi pxi-tablet",
        children: /* @__PURE__ */ jsxs("g", { className: "t", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.75 6.25A4 4 0 0 1 7.75 2.25L16.25 2.25A4 4 0 0 1 20.25 6.25L20.25 17.75A4 4 0 0 1 16.25 21.75L7.75 21.75A4 4 0 0 1 3.75 17.75Z" }),
          /* @__PURE__ */ jsx("path", { d: "M10.75 18.5H13.25" })
        ] })
      }
    )
  ] });
});
export {
  IconTablet
};
