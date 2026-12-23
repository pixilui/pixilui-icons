/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-jupyter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-jupyter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-jupyter .m{animation:pxi-brand-jupyter-m 1.2s}@keyframes pxi-brand-jupyter-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(372deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:rotate(357deg)}96%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-jupyter .a{animation:pxi-brand-jupyter-a 1.2s}@keyframes pxi-brand-jupyter-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-jupyter .b{animation:pxi-brand-jupyter-b 1.2s}@keyframes pxi-brand-jupyter-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-brand-jupyter .m{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-jupyter path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-jupyter path{fill:#F37626}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandJupyter = forwardRef(function IconBrandJupyter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-jupyter", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-jupyter ${className}` : "pxi pxi-brand-jupyter",
        children: [
          /* @__PURE__ */ jsx("path", { className: "m", d: "M7.96 20.5A1.49 1.5 0 0 1 6.48 22A1.49 1.5 0 0 1 4.99 20.5A1.49 1.5 0 0 1 6.48 19A1.49 1.5 0 0 1 7.96 20.5M19.15 3.19A1.18 1.19 0 0 1 17.97 4.38A1.18 1.19 0 0 1 16.79 3.19A1.18 1.19 0 0 1 17.97 2A1.18 1.19 0 0 1 19.15 3.19M6.16 4.78A.87 .88 0 0 1 5.29 5.66A.87 .88 0 0 1 4.42 4.78A.87 .88 0 0 1 5.29 3.9A.87 .88 0 0 1 6.16 4.78" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12.27 6.04C15.41 6.04 18.16 7.19 19.58 8.9A7.8 7.8 0 0 0 16.75 5.11A7.7 7.7 0 0 0 12.27 3.67A7.7 7.7 0 0 0 7.79 5.11A7.8 7.8 0 0 0 4.96 8.9C6.39 7.2 9.13 6.04 12.27 6.04" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.27 17.12C9.13 17.12 6.39 15.97 4.97 14.27A7.8 7.8 0 0 0 7.8 18.06A7.7 7.7 0 0 0 12.28 19.5A7.7 7.7 0 0 0 16.76 18.06A7.8 7.8 0 0 0 19.58 14.27C18.16 15.97 15.41 17.12 12.27 17.12Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandJupyter
};
