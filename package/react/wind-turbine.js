/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-wind-turbine{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-wind-turbine *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wind-turbine .b{animation:pxi-wind-turbine-b 1.3s}@keyframes pxi-wind-turbine-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:rotate(80deg);animation-timing-function:linear}46%{transform:rotate(470deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:rotate(720deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wind-turbine .t{animation:pxi-wind-turbine-t 1.3s}@keyframes pxi-wind-turbine-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(1deg)}88%{transform:none}}}.pxi-wind-turbine .b{transform-box:view-box;transform-origin:12px 9.5px}.pxi-wind-turbine .t{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWindTurbine = forwardRef(function IconWindTurbine2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-wind-turbine", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-wind-turbine ${className}` : "pxi pxi-wind-turbine",
        children: /* @__PURE__ */ jsxs("g", { className: "t", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 12.25V21.5M8 21.5H16" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 7.9C9.9 6 10.2 3 12 1.5C13.3 3.2 13.3 6 12 7.9Z" }),
            /* @__PURE__ */ jsx("path", { d: "M13.39 10.3C16.08 9.43 18.53 11.19 18.93 13.5C16.81 13.78 14.38 12.38 13.39 10.3Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10.61 10.3C10.02 13.07 7.27 14.31 5.07 13.5C5.89 11.52 8.32 10.12 10.61 10.3Z" }),
            /* @__PURE__ */ jsx("path", { d: "M11 9.5a1 1 0 1 1 2 0a1 1 0 1 1 -2 0Z" })
          ] })
        ] })
      }
    )
  ] });
});
export {
  IconWindTurbine
};
