/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-zoom{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-zoom *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-zoom .l{animation:pxi-brand-zoom-l .62s calc(var(--i)*90ms)}@keyframes pxi-brand-zoom-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(.6px) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-3px);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateY(.3px) scale(1.04,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:none}}}.pxi-brand-zoom path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-zoom path{fill:#0B5CFF}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandZoom = forwardRef(function IconBrandZoom2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-zoom", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-zoom ${className}` : "pxi pxi-brand-zoom",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M6.19 14.21H2.62A.62 .62 0 0 1 2.05 13.83A.62 .62 0 0 1 2.18 13.15L4.66 10.68H2.88A.88 .88 0 0 1 2 9.79H5.3C5.55 9.79 5.77 9.94 5.87 10.17A.62 .62 0 0 1 5.74 10.85L3.26 13.33H5.31C5.8 13.33 6.2 13.72 6.2 14.21Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "3" }, d: "M22 11.45A1.72 1.72 0 0 0 19 10.3A1.72 1.72 0 0 0 17.72 9.73C16.77 9.73 16 10.5 16 11.45V14.21A.88 .88 0 0 0 16.88 13.32V11.45A.84 .84 0 0 1 18.56 11.45V13.32C18.56 13.81 18.95 14.21 19.44 14.21V11.45A.84 .84 0 0 1 21.12 11.45V13.32C21.12 13.81 21.51 14.21 22 14.21Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "2" }, d: "M15.55 12A2.27 2.27 0 1 1 11.01 12A2.27 2.27 0 0 1 15.55 12M14.67 12A1.39 1.39 0 1 0 11.89 12A1.39 1.39 0 0 0 14.67 12" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M10.65 12A2.27 2.27 0 1 1 6.11 12A2.27 2.27 0 0 1 10.65 12ZM9.77 12A1.39 1.39 0 1 0 6.99 12A1.39 1.39 0 0 0 9.77 12" })
        ]
      }
    )
  ] });
});
export {
  IconBrandZoom
};
