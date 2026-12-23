/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-perplexity{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-perplexity *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-perplexity .w{animation:pxi-brand-perplexity-w 1.05s}@keyframes pxi-brand-perplexity-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.3,1)}34%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.08,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(.98,1)}94%{transform:none}}}.pxi-brand-perplexity .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-perplexity path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-perplexity path{fill:#1FB8CD}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandPerplexity = forwardRef(function IconBrandPerplexity2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-perplexity", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-brand-perplexity ${className}` : "pxi pxi-brand-perplexity",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M20.66 7.91H18.74V2.06L12.48 7.35V2.13H11.52V7.29L5.74 2V7.91H3.33V16.57H5.74V22L11.52 16.7V21.87H12.48V16.83L18.26 21.98V16.57H20.66ZM17.78 4.13V7.91H13.31ZM6.7 4.19L10.76 7.91H6.7ZM4.3 15.61V8.87H10.84L5.74 13.97V15.61ZM6.71 19.81V14.37L11.52 9.55V15.39ZM17.3 19.83L12.48 15.54V9.55L17.3 14.36ZM19.7 15.61H18.26V13.97L13.16 8.87H19.7Z" })
      }
    )
  ] });
});
export {
  IconBrandPerplexity
};
