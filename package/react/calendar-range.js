/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-calendar-range{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-calendar-range *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-range .b{animation:pxi-calendar-range-b 1.05s}@keyframes pxi-calendar-range-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-8.5px)}36%{transform:translateX(-8.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(.7px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-range .l{animation:pxi-calendar-range-l 1.05s}@keyframes pxi-calendar-range-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.02,1)}36%{transform:scale(.02,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.12,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-range .a{animation:pxi-calendar-range-a 1.05s}@keyframes pxi-calendar-range-a{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.15)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-range .c{animation:pxi-calendar-range-c 1.05s}@keyframes pxi-calendar-range-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(.6px)}36%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.7px)}80%{transform:none}}}.pxi-calendar-range .l{transform-box:view-box;transform-origin:9.25px 15.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCalendarRange = forwardRef(function IconCalendarRange2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-calendar-range", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-calendar-range ${className}` : "pxi pxi-calendar-range",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2.75 9A4.75 4.75 0 0 1 7.5 4.25L16.5 4.25A4.75 4.75 0 0 1 21.25 9L21.25 16.75A4.75 4.75 0 0 1 16.5 21.5L7.5 21.5A4.75 4.75 0 0 1 2.75 16.75ZM7.75 2.25L7.75 6M16.25 2.25L16.25 6M2.75 10H21.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.25 15.6a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M9.25 15.6H14.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.75 15.6a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconCalendarRange
};
