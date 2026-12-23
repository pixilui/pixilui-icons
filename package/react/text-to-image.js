/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-text-to-image{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-to-image *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-image .w{animation:pxi-text-to-image-w .9s calc(var(--i)*50ms)}@keyframes pxi-text-to-image-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(3px,3px);stroke-dashoffset:0;opacity:0}23%,56%{transform:none;stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}57%{opacity:1}90%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-image .f{animation:pxi-text-to-image-f .9s}@keyframes pxi-text-to-image-f{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.03)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-image .h{animation:pxi-text-to-image-h .9s}@keyframes pxi-text-to-image-h{0%,16%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}17%{stroke-dashoffset:-1;opacity:1}17.1%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}29%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-image .o{animation:pxi-text-to-image-o .9s}@keyframes pxi-text-to-image-o{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(3px) scale(0)}46%{transform:translateY(4px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.6px) scale(1.12)}90%{transform:none}}}.pxi-text-to-image [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTextToImage = forwardRef(function IconTextToImage2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-text-to-image", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-text-to-image ${className}` : "pxi pxi-text-to-image",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "0" }, d: "M2.75 4H11.5" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "1" }, d: "M2.75 8H7.5" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M7 12.5L7 17.5A4 4 0 0 0 11 21.5L17.5 21.5A4 4 0 0 0 21.5 17.5L21.5 11A4 4 0 0 0 17.5 7L12.5 7" }),
          /* @__PURE__ */ jsx("path", { className: "h", pathLength: "1", d: "M7.6 19.25L11.39 15.7A1.3 1.3 0 0 1 13.14 15.68L14.67 17.02A1.3 1.3 0 0 0 16.35 17.05L16.92 16.58A1.3 1.3 0 0 1 18.58 16.58L21.2 18.75" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M15.65 11.25a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconTextToImage
};
