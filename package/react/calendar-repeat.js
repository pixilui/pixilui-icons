/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-calendar-repeat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-calendar-repeat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-repeat .r{animation:pxi-calendar-repeat-r 1s}@keyframes pxi-calendar-repeat-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-40deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(390deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(354deg)}97%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-repeat .c{animation:pxi-calendar-repeat-c 1s}@keyframes pxi-calendar-repeat-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(3deg)}90%{transform:none}}}.pxi-calendar-repeat .r{transform-box:view-box;transform-origin:12px 15.75px}.pxi-calendar-repeat .c{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCalendarRepeat = forwardRef(function IconCalendarRepeat2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-calendar-repeat", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-calendar-repeat ${className}` : "pxi pxi-calendar-repeat",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 9.25A5 5 0 0 1 8 4.25H16A5 5 0 0 1 21 9.25V16.5A5 5 0 0 1 16 21.5H8A5 5 0 0 1 3 16.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M3 10H21" }),
            /* @__PURE__ */ jsx("path", { d: "M7.75 2.25L7.75 6M16.25 2.25L16.25 6" })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "r", children: /* @__PURE__ */ jsx("path", { d: "M9.18 14.72A3 3 0 0 1 14.6 14.25M14.82 16.78A3 3 0 0 1 9.4 17.25M14.9 12.2L14.77 14.09A0.3 0.3 0 0 1 14.44 14.37L12.6 14.2M9.1 19.3L9.23 17.41A0.3 0.3 0 0 1 9.56 17.13L11.4 17.3" }) })
        ]
      }
    )
  ] });
});
export {
  IconCalendarRepeat
};
