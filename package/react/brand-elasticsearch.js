/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-elasticsearch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-elasticsearch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-elasticsearch .p{animation:pxi-brand-elasticsearch-p .72s calc(var(--i)*80ms)}@keyframes pxi-brand-elasticsearch-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateX(2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(.2px)}100%{transform:none}}}.pxi-brand-elasticsearch path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandElasticsearch = forwardRef(function IconBrandElasticsearch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-elasticsearch", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-elasticsearch ${className}` : "pxi pxi-brand-elasticsearch",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "0" }, d: "M13.16 2C9.24 2 5.84 4.26 4.2 7.56H17.24A3.97 3.97 0 0 0 19.8 6.63C20.17 6.32 20.52 5.98 20.84 5.59L20.84 5.59A9.98 9.98 0 0 0 13.16 2" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "1" }, d: "M3.5 9.41A10 10 0 0 0 3.5 14.59H15.75A2.59 2.59 0 1 0 15.75 9.41Z" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "2" }, d: "M4.2 16.44C5.84 19.74 9.24 22 13.16 22C16.25 22 19 20.6 20.84 18.41L20.84 18.41A8.33 8.33 0 0 0 19.8 17.37A3.97 3.97 0 0 0 17.24 16.44Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandElasticsearch
};
