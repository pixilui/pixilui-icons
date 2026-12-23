/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-laptop-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-laptop-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-laptop-code .l{animation:pxi-laptop-code-l .95s}@keyframes pxi-laptop-code-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(1.05,.05)}30%{transform:scale(1.05,.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(.99,1.08)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-laptop-code .x{animation:pxi-laptop-code-x .95s}@keyframes pxi-laptop-code-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(5px) scale(.2);opacity:0}42%{transform:translate(2px,3px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}68%{transform:translateX(-.8px) scale(1.12)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-laptop-code .y{animation:pxi-laptop-code-y .95s}@keyframes pxi-laptop-code-y{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(5px) scale(.2);opacity:0}42%{transform:translate(-2px,3px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}68%{transform:translateX(.8px) scale(1.12)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-laptop-code .b{animation:pxi-laptop-code-b .95s}@keyframes pxi-laptop-code-b{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(1.04,1)}50%{transform:scale(.98,1)}68%{transform:none}}}.pxi-laptop-code .l{transform-box:view-box;transform-origin:12px 19.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLaptopCode = forwardRef(function IconLaptopCode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-laptop-code", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-laptop-code ${className}` : "pxi pxi-laptop-code",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M4 7.25A3.25 3.25 0 0 1 7.25 4L16.75 4A3.25 3.25 0 0 1 20 7.25L20 12.75A3.25 3.25 0 0 1 16.75 16L7.25 16A3.25 3.25 0 0 1 4 12.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M1.75 19.75H22.25" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M10.4 7.5L8.65 9.69A0.5 0.5 0 0 0 8.65 10.31L10.4 12.5" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M13.6 7.5L15.35 9.69A0.5 0.5 0 0 1 15.35 10.31L13.6 12.5" })
        ]
      }
    )
  ] });
});
export {
  IconLaptopCode
};
