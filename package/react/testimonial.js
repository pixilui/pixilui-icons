/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-testimonial{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-testimonial *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-testimonial .a{animation:pxi-testimonial-a 1.1s}@keyframes pxi-testimonial-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-.8px) scale(1.12)}52%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-testimonial .b{animation:pxi-testimonial-b 1.1s}@keyframes pxi-testimonial-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.3);opacity:0}24%{transform:scale(.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{opacity:1}54%{transform:rotate(-2deg) scale(1.04)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-testimonial .t{animation:pxi-testimonial-t 1.1s}@keyframes pxi-testimonial-t{0%{}14%{transform:scale(.05,1)}42%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.08,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-testimonial .n{animation:pxi-testimonial-n 1.1s}@keyframes pxi-testimonial-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.3,1)}28%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.08,1)}72%{transform:none}}}.pxi-testimonial .b{transform-box:view-box;transform-origin:7px 15.8px}.pxi-testimonial .t{transform-box:view-box;transform-origin:7px 7.6px}.pxi-testimonial .n{transform-box:view-box;transform-origin:11px 19.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTestimonial = forwardRef(function IconTestimonial2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-testimonial", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-testimonial ${className}` : "pxi pxi-testimonial",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.25 6.25A4 4 0 0 1 6.25 2.25L17.75 2.25A4 4 0 0 1 21.75 6.25L21.75 9A4 4 0 0 1 17.75 13L10.58 13A0.5 0.5 0 0 0 10.26 13.11L8.09 14.9A0.79 0.79 0 0 1 6.8 14.4L6.66 13.43A0.5 0.5 0 0 0 6.17 13L4.42 13A2.17 2.17 0 0 1 2.25 10.82Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M7 7.6H17" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.65 19.75a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M11 19.75H17.5" })
        ]
      }
    )
  ] });
});
export {
  IconTestimonial
};
