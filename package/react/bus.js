/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bus{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bus *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bus .b{animation:pxi-bus-b 1s}@keyframes pxi-bus-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(1.2px) scale(1.04,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-2px) rotate(-3deg) scale(.98,1.04);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(1px) rotate(0deg) scale(1.04,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-1.2px) rotate(2.5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translateY(.5px) scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bus .l{animation:pxi-bus-l 1s}@keyframes pxi-bus-l{0%{animation-timing-function:steps(1)}14%{opacity:.1;animation-timing-function:steps(1)}26%{opacity:1;animation-timing-function:steps(1)}40%{opacity:.1;animation-timing-function:steps(1)}52%{opacity:1}}}.pxi-bus .b{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBus = forwardRef(function IconBus2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bus", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bus ${className}` : "pxi pxi-bus",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.5 7A4 4 0 0 1 7.5 3L16.5 3A4 4 0 0 1 20.5 7L20.5 14.5A4 4 0 0 1 16.5 18.5L7.5 18.5A4 4 0 0 1 3.5 14.5Z" }),
          /* @__PURE__ */ jsx("path", { d: "M3.5 12.25H20.5M9.5 6H14.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6.95 15.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.25 15.4L7.26 15.4M16.45 15.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.75 15.4L16.76 15.4" }),
          /* @__PURE__ */ jsx("path", { d: "M6.25 18.5V20.75M17.75 18.5V20.75" })
        ] })
      }
    )
  ] });
});
export {
  IconBus
};
