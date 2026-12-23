/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-door{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-door *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-door .d{animation:pxi-door-d 1s}@keyframes pxi-door-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:skewY(12deg) scale(.12,1)}32%{transform:skewY(12deg) scale(.12,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:skewY(-2deg) scale(1.22,1)}74%{transform:scale(.95,1)}90%{transform:none}}}.pxi-door .d{transform-box:view-box;transform-origin:5.25px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDoor = forwardRef(function IconDoor2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-door", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-door ${className}` : "pxi pxi-door",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M13.75 4.25H15.75A3 3 0 0 1 18.75 7.25V19.25H21.25M2.75 19.25H5.25" }),
          /* @__PURE__ */ jsxs("g", { className: "d", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.25 5.38A1.6 1.6 0 0 1 6.5 3.82L12.04 2.58A1.4 1.4 0 0 1 13.75 3.95L13.75 20.05A1.4 1.4 0 0 1 12.04 21.42L6.5 20.18A1.6 1.6 0 0 1 5.25 18.62Z" }),
            /* @__PURE__ */ jsx("path", { className: "k", d: "M10.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11 12L11.01 12" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconDoor
};
