/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-angular{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-angular *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-angular .a{animation:pxi-brand-angular-a 1.05s}@keyframes pxi-brand-angular-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(-1.6px) rotate(-6deg)}38%{transform:translateX(-1.6px) rotate(-6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateX(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-angular .b{animation:pxi-brand-angular-b 1.05s}@keyframes pxi-brand-angular-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(1.6px) rotate(6deg)}38%{transform:translateX(1.6px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-angular .c{animation:pxi-brand-angular-c 1.05s}@keyframes pxi-brand-angular-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(1.4px)}38%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-angular .d{animation:pxi-brand-angular-d 1.05s}@keyframes pxi-brand-angular-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(.6)}42%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.18)}82%{transform:none}}}.pxi-brand-angular path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandAngular = forwardRef(function IconBrandAngular2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-angular", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-angular ${className}` : "pxi pxi-brand-angular",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M15.93 16.76H8.07L7.07 19.19L12 22L16.93 19.19Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.24 2L20.77 16.05L21.45 5.33Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.76 2L2.55 5.33L3.23 16.05Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M9.42 13.61H14.58L12 7.33Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandAngular
};
