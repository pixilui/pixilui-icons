/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-lips{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-lips *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lips .u{animation:pxi-lips-u 1.1s}@keyframes pxi-lips-u{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(-1.8px) scale(.86,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(-2.4px) scale(.72,1.35);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(-1.2px) scale(.95,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lips .d{animation:pxi-lips-d 1.1s}@keyframes pxi-lips-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(2px) scale(.86,1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(2.8px) scale(.72,1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(1.2px) scale(.95,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lips .m{animation:pxi-lips-m 1.1s}@keyframes pxi-lips-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(1.4px) scale(.86,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(-1px) scale(.72,-1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:scale(.95,1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLips = forwardRef(function IconLips2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-lips", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-lips ${className}` : "pxi pxi-lips",
        children: [
          /* @__PURE__ */ jsx("path", { className: "u", d: "M2.25 12C5 8.6 8 6.25 9.75 6.25C10.75 6.25 11.4 7 12 7C12.6 7 13.25 6.25 14.25 6.25C16 6.25 19 8.6 21.75 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M2.25 12C5 15.8 8.4 18 12 18C15.6 18 19 15.8 21.75 12" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M2.25 12C6 11.2 9 12.1 12 12.1C15 12.1 18 11.2 21.75 12" })
        ]
      }
    )
  ] });
});
export {
  IconLips
};
