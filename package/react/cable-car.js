/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cable-car{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cable-car *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cable-car .t{animation:pxi-cable-car-t 1.25s}@keyframes pxi-cable-car-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(3px,-.45px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(-3px,.45px);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cable-car .c{animation:pxi-cable-car-c 1.25s}@keyframes pxi-cable-car-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(-2deg)}99%{transform:none}}}.pxi-cable-car .c{transform-box:view-box;transform-origin:12px 4.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCableCar = forwardRef(function IconCableCar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cable-car", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cable-car ${className}` : "pxi pxi-cable-car",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2 5.75L22 2.75" }),
          /* @__PURE__ */ jsx("g", { className: "t", children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 4.25V9.25" }),
            /* @__PURE__ */ jsx("path", { d: "M4 13A3.75 3.75 0 0 1 7.75 9.25L16.25 9.25A3.75 3.75 0 0 1 20 13L20 17A3.75 3.75 0 0 1 16.25 20.75L7.75 20.75A3.75 3.75 0 0 1 4 17Z" }),
            /* @__PURE__ */ jsx("path", { d: "M4 14.75H20M12 9.25V14.75" })
          ] }) })
        ]
      }
    )
  ] });
});
export {
  IconCableCar
};
