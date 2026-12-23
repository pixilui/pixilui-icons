/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-calendar-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-calendar-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-check .c{animation:pxi-calendar-check-c .85s}@keyframes pxi-calendar-check-c{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(.8px) scale(1.02,.96)}72%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-check .f{animation:pxi-calendar-check-f .85s}@keyframes pxi-calendar-check-f{0%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scaleY(.04);opacity:1}35%,to{transform:scaleY(0);opacity:0}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-check .k{animation:pxi-calendar-check-k .85s}@keyframes pxi-calendar-check-k{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}19%,30%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}31%{opacity:1}62%{stroke-dashoffset:0}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-check .r{animation:pxi-calendar-check-r .85s}@keyframes pxi-calendar-check-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-1.5px)}36%{transform:translateY(-1.5px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(.5px)}66%{transform:none}}}.pxi-calendar-check [pathLength]{stroke-dasharray:1}.pxi-calendar-check .c{transform-box:view-box;transform-origin:12px 21.5px}.pxi-calendar-check .f{transform-box:view-box;transform-origin:12px 9.75px}.pxi-calendar-check .f{opacity:0}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCalendarCheck = forwardRef(function IconCalendarCheck2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-calendar-check", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-calendar-check ${className}` : "pxi pxi-calendar-check",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 9.25A5 5 0 0 1 8 4.25L16 4.25A5 5 0 0 1 21 9.25L21 16.5A5 5 0 0 1 16 21.5L8 21.5A5 5 0 0 1 3 16.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M3 9.75H21" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M3 9.75V16.5A5 5 0 0 0 8 21.5H16A5 5 0 0 0 21 16.5V9.75" }),
            /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M8.3 15.9L10.9 18.2L15.8 13.1" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M7.75 2.25V6.1" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M16.25 2.25V6.1" })
        ]
      }
    )
  ] });
});
export {
  IconCalendarCheck
};
