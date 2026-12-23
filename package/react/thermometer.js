/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-thermometer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-thermometer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-thermometer .m{animation:pxi-thermometer-m .95s}@keyframes pxi-thermometer-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,.25)}32%{transform:scale(1,.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1,1.24)}76%{transform:scale(1,1.24);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-thermometer .b{animation:pxi-thermometer-b .95s}@keyframes pxi-thermometer-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.7)}32%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.25)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-thermometer .t{animation:pxi-thermometer-t .95s}@keyframes pxi-thermometer-t{0%,56%{transform:none;animation-timing-function:ease-in-out}61%{transform:rotate(3deg);animation-timing-function:ease-in-out}66%{transform:rotate(-3deg);animation-timing-function:ease-in-out}71%{transform:rotate(2.4deg);animation-timing-function:ease-in-out}76%{transform:rotate(-1.6deg);animation-timing-function:ease-in-out}82%{transform:none}}}.pxi-thermometer .m{transform-box:view-box;transform-origin:12px 15.5px}.pxi-thermometer .t{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconThermometer = forwardRef(function IconThermometer2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-thermometer", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-thermometer ${className}` : "pxi pxi-thermometer",
        children: /* @__PURE__ */ jsxs("g", { className: "t", children: [
          /* @__PURE__ */ jsx("path", { d: "M9 13.25V5.5A3 3 0 0 1 15 5.5V13.25A5 5 0 1 1 9 13.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M10.5 17.25a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M12 15.5V8" })
        ] })
      }
    )
  ] });
});
export {
  IconThermometer
};
