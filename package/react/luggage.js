/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-luggage{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-luggage *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-luggage .h{animation:pxi-luggage-h 1.05s}@keyframes pxi-luggage-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(3px) scale(1,.2)}22%{transform:translateY(3px) scale(1,.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-.8px) scale(1,1.15)}48%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-luggage .c{animation:pxi-luggage-c 1.05s}@keyframes pxi-luggage-c{0%,30%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateX(1.4px) rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(-.4px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-luggage .h{transform-box:view-box;transform-origin:12px 7px}.pxi-luggage .c{transform-box:view-box;transform-origin:8px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLuggage = forwardRef(function IconLuggage2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-luggage", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-luggage ${className}` : "pxi pxi-luggage",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M5 10.25A3.25 3.25 0 0 1 8.25 7L15.75 7A3.25 3.25 0 0 1 19 10.25L19 16.25A3.25 3.25 0 0 1 15.75 19.5L8.25 19.5A3.25 3.25 0 0 1 5 16.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M9.25 10.5V16M14.75 10.5V16" }),
          /* @__PURE__ */ jsx("path", { d: "M8 19.5V21.25M16 19.5V21.25" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M9 7V4.25A1.5 1.5 0 0 1 10.5 2.75H13.5A1.5 1.5 0 0 1 15 4.25V7" })
        ] })
      }
    )
  ] });
});
export {
  IconLuggage
};
