/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-gallery-view{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gallery-view *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gallery-view .a{animation:pxi-gallery-view-a .95s}@keyframes pxi-gallery-view-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(9px) scale(.25);opacity:0}21%,26%{transform:translateY(11px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}56%{transform:translateY(-.5px) scale(1.06)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gallery-view .t{animation:pxi-gallery-view-t .56s calc(var(--i)*90ms)}@keyframes pxi-gallery-view-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateY(2px) scale(.3)}40%{transform:translateY(2px) scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.6px) scale(1.2)}100%{transform:translateY(0) scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGalleryView = forwardRef(function IconGalleryView2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-gallery-view", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-gallery-view ${className}` : "pxi pxi-gallery-view",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 6.5A3.5 3.5 0 0 1 6.5 3L17.5 3A3.5 3.5 0 0 1 21 6.5L21 9.75A3.5 3.5 0 0 1 17.5 13.25L6.5 13.25A3.5 3.5 0 0 1 3 9.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "0" }, d: "M3 17.75A1.5 1.5 0 0 1 4.5 16.25L6.25 16.25A1.5 1.5 0 0 1 7.75 17.75L7.75 19.5A1.5 1.5 0 0 1 6.25 21L4.5 21A1.5 1.5 0 0 1 3 19.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "1" }, d: "M9.6 17.75A1.5 1.5 0 0 1 11.1 16.25L12.85 16.25A1.5 1.5 0 0 1 14.35 17.75L14.35 19.5A1.5 1.5 0 0 1 12.85 21L11.1 21A1.5 1.5 0 0 1 9.6 19.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "2" }, d: "M16.25 17.75A1.5 1.5 0 0 1 17.75 16.25L19.5 16.25A1.5 1.5 0 0 1 21 17.75L21 19.5A1.5 1.5 0 0 1 19.5 21L17.75 21A1.5 1.5 0 0 1 16.25 19.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconGalleryView
};
