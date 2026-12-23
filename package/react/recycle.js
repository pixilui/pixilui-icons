/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-recycle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-recycle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-recycle .r{animation:pxi-recycle-r 1.1s}@keyframes pxi-recycle-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-34deg) scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(386deg) scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(354deg) scale(1)}100%{transform:rotate(360deg)}}}.pxi-recycle .r{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRecycle = forwardRef(function IconRecycle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-recycle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-recycle ${className}` : "pxi pxi-recycle",
        children: /* @__PURE__ */ jsxs("g", { className: "r", children: [
          /* @__PURE__ */ jsx("path", { d: "M8.4 7.6L10.5 4A1.75 1.75 0 0 1 13.5 4L16.2 8.6M16.9 5.4L16.4 8.9L13 8.3" }),
          /* @__PURE__ */ jsx("path", { d: "M18.48 12.58L20.54 16.2A1.75 1.75 0 0 1 19.04 18.8L13.71 18.84M16.13 21.04L13.35 18.86L15.57 16.22" }),
          /* @__PURE__ */ jsx("path", { d: "M9.12 18.82L4.96 18.8A1.75 1.75 0 0 1 3.46 16.2L6.09 11.56M2.97 12.56L6.25 11.24L7.43 14.48" })
        ] })
      }
    )
  ] });
});
export {
  IconRecycle
};
