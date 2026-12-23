/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-multimodal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-multimodal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multimodal .a{animation:pxi-multimodal-a .95s}@keyframes pxi-multimodal-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translate(5px,5px) rotate(90deg) scale(.3)}36%{transform:translate(5px,5px) rotate(90deg) scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(-1px,-1px) rotate(0deg) scale(1.08)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multimodal .b{animation:pxi-multimodal-b .95s}@keyframes pxi-multimodal-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translate(-5px,5px) rotate(90deg) scale(.3)}38%{transform:translate(-5px,5px) rotate(90deg) scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translate(1px,-1px) rotate(180deg) scale(1.08)}84%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multimodal .c{animation:pxi-multimodal-c .95s}@keyframes pxi-multimodal-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translate(5px,-5px) rotate(-90deg) scale(.3)}40%{transform:translate(5px,-5px) rotate(-90deg) scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translate(-1px,1px) rotate(4deg) scale(1.08)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-multimodal .s{animation:pxi-multimodal-s .95s}@keyframes pxi-multimodal-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translate(-5px,-5px) rotate(-90deg) scale(.3)}42%{transform:translate(-5px,-5px) rotate(-90deg) scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translate(.8px,.8px) rotate(90deg) scale(1.15)}88%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMultimodal = forwardRef(function IconMultimodal2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-multimodal", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-multimodal ${className}` : "pxi pxi-multimodal",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 7a4 4 0 1 1 8 0a4 4 0 1 1 -8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13.25 5.4A2.4 2.4 0 0 1 15.65 3L18.6 3A2.4 2.4 0 0 1 21 5.4L21 8.35A2.4 2.4 0 0 1 18.6 10.75L15.65 10.75A2.4 2.4 0 0 1 13.25 8.35Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M5.78 15.39A1.4 1.4 0 0 1 8.22 15.39L10.21 18.91A1.4 1.4 0 0 1 9 21L5 21A1.4 1.4 0 0 1 3.79 18.91Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17.1 12.7Q18.16 16.04 21.5 17.1Q18.16 18.16 17.1 21.5Q16.04 18.16 12.7 17.1Q16.04 16.04 17.1 12.7Z" })
        ]
      }
    )
  ] });
});
export {
  IconMultimodal
};
