/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-langchain{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-langchain *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-langchain .a{animation:pxi-brand-langchain-a .95s}@keyframes pxi-brand-langchain-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(1.8px,-1.8px) rotate(9deg)}38%{transform:translate(1.8px,-1.8px) rotate(9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translate(-.5px,.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-langchain .b{animation:pxi-brand-langchain-b .95s}@keyframes pxi-brand-langchain-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(-1.8px,1.8px) rotate(9deg)}38%{transform:translate(-1.8px,1.8px) rotate(9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translate(.5px,-.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}}.pxi-brand-langchain path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-langchain path{fill:#7FC8FF}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandLangchain = forwardRef(function IconBrandLangchain2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-langchain", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-langchain ${className}` : "pxi pxi-brand-langchain",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M13.5 2A5.78 5.78 0 0 0 9.4 3.68L6.54 6.55L9.27 9.27L12.13 6.41A1.9 1.9 0 0 1 14.86 6.41A1.9 1.9 0 0 1 14.86 9.14L12 12L14.73 14.73L17.59 11.87C19.83 9.62 19.83 5.93 17.59 3.68A5.77 5.77 0 0 0 13.5 2" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.27 9.27L6.41 12.13C4.17 14.38 4.17 18.07 6.41 20.32A5.77 5.77 0 0 0 10.5 22A5.78 5.78 0 0 0 14.59 20.32L17.45 17.46L14.73 14.73L11.87 17.59A1.9 1.9 0 0 1 9.14 17.59A1.9 1.9 0 0 1 9.14 14.86L12 12Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandLangchain
};
