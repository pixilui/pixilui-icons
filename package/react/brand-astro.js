/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-astro{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-astro *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-astro .a{animation:pxi-brand-astro-a 1.05s}@keyframes pxi-brand-astro-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.9px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-1.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-astro .b{animation:pxi-brand-astro-b 1.05s}@keyframes pxi-brand-astro-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.1,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:scale(.92,1.3);animation-timing-function:ease-in-out}42%{transform:scale(1.06,1);animation-timing-function:ease-in-out}52%{transform:scale(.92,1.3);animation-timing-function:ease-in-out}62%{transform:scale(1.04,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-brand-astro .b{transform-box:view-box;transform-origin:12px 15.5px}.pxi-brand-astro .a{transform-box:view-box;transform-origin:12px 17px}.pxi-brand-astro path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-astro path{fill:#BC52EE}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandAstro = forwardRef(function IconBrandAstro2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-astro", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-astro ${className}` : "pxi pxi-brand-astro",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.96 18.8C7.98 17.91 7.69 16.04 8.1 14.68C8.81 15.54 9.8 15.81 10.83 15.96C12.41 16.2 13.96 16.11 15.43 15.4C15.6 15.31 15.75 15.21 15.94 15.1C16.07 15.49 16.11 15.89 16.06 16.29C15.94 17.28 15.45 18.04 14.65 18.62C14.34 18.85 14 19.06 13.68 19.28C12.67 19.95 12.4 20.73 12.78 21.88L12.81 22A2.63 2.63 0 0 1 11.64 21.01A2.75 2.75 0 0 1 11.19 19.5C11.18 19.23 11.18 18.96 11.15 18.7C11.06 18.06 10.75 17.77 10.18 17.76C9.59 17.74 9.12 18.1 9 18.66C8.99 18.71 8.98 18.75 8.96 18.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4 15.1S6.7 13.79 9.41 13.79L11.45 7.48C11.53 7.18 11.75 6.97 12 6.97S12.48 7.18 12.55 7.48L14.59 13.79C17.8 13.79 20 15.1 20 15.1L15.41 2.61C15.28 2.24 15.05 2 14.75 2H9.25C8.95 2 8.73 2.24 8.59 2.61Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandAstro
};
