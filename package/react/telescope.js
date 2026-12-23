/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-telescope{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-telescope *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-telescope .t{animation:pxi-telescope-t 1.15s}@keyframes pxi-telescope-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-10deg) scale(1.05,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-telescope .t{transform-box:view-box;transform-origin:12px 11px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTelescope = forwardRef(function IconTelescope2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-telescope", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-telescope ${className}` : "pxi pxi-telescope",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.45 10.75A1.2 1.2 0 0 1 5.16 9.21L15.36 5.5A1.2 1.2 0 0 1 16.9 6.22L17.79 8.66A1.2 1.2 0 0 1 17.07 10.2L6.87 13.91A1.2 1.2 0 0 1 5.34 13.19Z" }),
            /* @__PURE__ */ jsx("path", { d: "M17.1 4.4L20.4 3.2A.9 .9 0 0 1 21.6 3.75L22.6 6.9A.9 .9 0 0 1 22.2 8.1L18.9 9.3" }),
            /* @__PURE__ */ jsx("path", { d: "M4.7 11.1L2.2 12L3 14.3L5.6 13.4" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M11.75 13.25L8 21.25M12.25 13.25L16 21.25" })
        ]
      }
    )
  ] });
});
export {
  IconTelescope
};
