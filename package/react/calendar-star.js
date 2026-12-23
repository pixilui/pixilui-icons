/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-calendar-star{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-calendar-star *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-star .s{animation:pxi-calendar-star-s .95s}@keyframes pxi-calendar-star-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0);opacity:1}24%{transform:translateY(-12px) rotate(-220deg) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{opacity:1}46%{transform:translateY(1px) rotate(0deg) scale(1.15,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.6px) rotate(12deg) scale(1.25)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-star .c{animation:pxi-calendar-star-c .95s}@keyframes pxi-calendar-star-c{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(1.8px) scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.7px) scale(.99,1.03)}86%{transform:none}}}.pxi-calendar-star .c{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCalendarStar = forwardRef(function IconCalendarStar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-calendar-star", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-calendar-star ${className}` : "pxi pxi-calendar-star",
        children: [
          /* @__PURE__ */ jsx("g", { className: "c", children: /* @__PURE__ */ jsx("path", { d: "M3 8.5A4.5 4.5 0 0 1 7.5 4L16.5 4A4.5 4.5 0 0 1 21 8.5L21 16.75A4.5 4.5 0 0 1 16.5 21.25L7.5 21.25A4.5 4.5 0 0 1 3 16.75ZM3 9H21M8 2L8 5.75M16 2L16 5.75" }) }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M11.72 12.05A0.3 0.3 0 0 1 12.28 12.05L13.01 13.88A0.1 0.1 0 0 0 13.09 13.94L15.05 14.07A0.3 0.3 0 0 1 15.22 14.6L13.71 15.85A0.1 0.1 0 0 0 13.68 15.95L14.17 17.86A0.3 0.3 0 0 1 13.71 18.18L12.05 17.13A0.1 0.1 0 0 0 11.95 17.13L10.29 18.18A0.3 0.3 0 0 1 9.83 17.86L10.32 15.95A0.1 0.1 0 0 0 10.29 15.85L8.78 14.6A0.3 0.3 0 0 1 8.95 14.07L10.91 13.94A0.1 0.1 0 0 0 10.99 13.88Z" })
        ]
      }
    )
  ] });
});
export {
  IconCalendarStar
};
