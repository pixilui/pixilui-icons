/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-calendar-heart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-calendar-heart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-heart .h{animation:pxi-calendar-heart-h 1s}@keyframes pxi-calendar-heart-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1.2)}42%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.16)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-calendar-heart .c{animation:pxi-calendar-heart-c 1s}@keyframes pxi-calendar-heart-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.6px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-1.6px) rotate(-3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(.4px) scale(1.02,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-1.2px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-calendar-heart .c{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCalendarHeart = forwardRef(function IconCalendarHeart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-calendar-heart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-calendar-heart ${className}` : "pxi pxi-calendar-heart",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 9.25A5 5 0 0 1 8 4.25H16A5 5 0 0 1 21 9.25V16.5A5 5 0 0 1 16 21.5H8A5 5 0 0 1 3 16.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M3 10H21" }),
            /* @__PURE__ */ jsx("path", { d: "M7.75 2.25L7.75 6M16.25 2.25L16.25 6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 18.09C11.54 18.09 9.1 16.47 9.1 14.85C9.1 13.86 9.8 13.22 10.55 13.22C11.19 13.22 11.71 13.57 12 14.15C12.29 13.57 12.81 13.22 13.45 13.22C14.2 13.22 14.9 13.86 14.9 14.85C14.9 16.47 12.46 18.09 12 18.09Z" })
        ]
      }
    )
  ] });
});
export {
  IconCalendarHeart
};
