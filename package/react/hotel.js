/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hotel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hotel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hotel .b{animation:pxi-hotel-b 1.05s}@keyframes pxi-hotel-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:scale(.97,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.01,.99)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hotel .h{animation:pxi-hotel-h 1.05s}@keyframes pxi-hotel-h{0%,10%{opacity:1;animation-timing-function:steps(1)}14%{opacity:.12;animation-timing-function:steps(1)}24%{opacity:1;animation-timing-function:steps(1)}29%{opacity:.12;animation-timing-function:steps(1)}38%{opacity:1}100%{opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hotel .d{animation:pxi-hotel-d 1.05s}@keyframes pxi-hotel-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.05,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(.2,1)}64%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:scale(1.06,1)}98%{transform:none}}}.pxi-hotel .b{transform-box:view-box;transform-origin:12px 21.5px}.pxi-hotel .d{transform-box:view-box;transform-origin:9.75px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHotel = forwardRef(function IconHotel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hotel", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hotel ${className}` : "pxi pxi-hotel",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.25 5.75A3.25 3.25 0 0 1 7.5 2.5L16.5 2.5A3.25 3.25 0 0 1 19.75 5.75L19.75 18.25A3.25 3.25 0 0 1 16.5 21.5L7.5 21.5A3.25 3.25 0 0 1 4.25 18.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M9.6 6.5V12M14.4 6.5V12M9.6 9.25H14.4" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M9.75 21.5V18A2.25 2.25 0 0 1 14.25 18V21.5" })
        ]
      }
    )
  ] });
});
export {
  IconHotel
};
