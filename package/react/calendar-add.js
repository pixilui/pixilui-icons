/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-calendar-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-calendar-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-add .c{animation:pxi-calendar-add-c .85s}@keyframes pxi-calendar-add-c{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(1.3px) scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-.7px) scale(.99,1.02)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-add .l{animation:pxi-calendar-add-l .85s}@keyframes pxi-calendar-add-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-3.4px) scale(.8,1)}26%{transform:translateY(-3.4px) scale(.8,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(.8px)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-add .s{animation:pxi-calendar-add-s .85s}@keyframes pxi-calendar-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(3px) scale(0);opacity:1}17%,40%{transform:translateY(-3px) rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(0) rotate(8deg) scale(1.2)}84%{transform:scale(.98)}}}.pxi-calendar-add .c{transform-box:view-box;transform-origin:12px 4.25px}.pxi-calendar-add .l{transform-box:view-box;transform-origin:12px 10px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCalendarAdd = forwardRef(function IconCalendarAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-calendar-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-calendar-add ${className}` : "pxi pxi-calendar-add",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 9.25A5 5 0 0 1 8 4.25L16 4.25A5 5 0 0 1 21 9.25L21 16.5A5 5 0 0 1 16 21.5L8 21.5A5 5 0 0 1 3 16.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M3 10H21" }),
            /* @__PURE__ */ jsx("path", { d: "M7.75 2.25L7.75 6M16.25 2.25L16.25 6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 13L12 18.5M9.25 15.75L14.75 15.75" })
        ]
      }
    )
  ] });
});
export {
  IconCalendarAdd
};
