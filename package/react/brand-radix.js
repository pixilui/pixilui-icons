/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-radix{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-radix *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-radix .p{animation:pxi-brand-radix-p .62s calc(var(--i)*110ms)}@keyframes pxi-brand-radix-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(.8px) scale(1.1,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:translateY(.4px) scale(1.06,.92)}100%{transform:none}}}.pxi-brand-radix path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandRadix = forwardRef(function IconBrandRadix2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-radix", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-radix ${className}` : "pxi pxi-brand-radix",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "0" }, d: "M11.6 22A6.4 6.4 0 0 1 5.2 15.6A6.4 6.4 0 0 1 11.6 9.2Z" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "1" }, d: "M11.6 2V8.4H5.2V2Z" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "2" }, d: "M15.6 8.4A3.2 3.2 0 1 1 15.6 2A3.2 3.2 0 0 1 15.6 8.4" })
        ]
      }
    )
  ] });
});
export {
  IconBrandRadix
};
