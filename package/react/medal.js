/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-medal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-medal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-medal .m{animation:pxi-medal-m 1s}@keyframes pxi-medal-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-medal .s{animation:pxi-medal-s 1s}@keyframes pxi-medal-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-20deg) scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(80deg) scale(1.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(72deg) scale(1)}100%{transform:rotate(72deg)}}}.pxi-medal .m{transform-box:view-box;transform-origin:12px 2.75px}.pxi-medal .s{transform-box:view-box;transform-origin:12px 15.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMedal = forwardRef(function IconMedal2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-medal", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-medal ${className}` : "pxi pxi-medal",
        children: /* @__PURE__ */ jsxs("g", { className: "m", children: [
          /* @__PURE__ */ jsx("path", { d: "M6 15.5a6 6 0 1 1 12 0a6 6 0 1 1 -12 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M11.64 13.33A0.4 0.4 0 0 1 12.36 13.33L12.81 14.25A0.3 0.3 0 0 0 13.04 14.41L14.05 14.56A0.4 0.4 0 0 1 14.27 15.24L13.54 15.95A0.3 0.3 0 0 0 13.45 16.22L13.63 17.23A0.4 0.4 0 0 1 13.05 17.65L12.14 17.17A0.3 0.3 0 0 0 11.86 17.17L10.95 17.65A0.4 0.4 0 0 1 10.37 17.23L10.55 16.22A0.3 0.3 0 0 0 10.46 15.95L9.73 15.24A0.4 0.4 0 0 1 9.95 14.56L10.96 14.41A0.3 0.3 0 0 0 11.19 14.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M8.9 10.3L5.25 2.75H9.75L12 7.75M15.1 10.3L18.75 2.75H14.25L12 7.75" })
        ] })
      }
    )
  ] });
});
export {
  IconMedal
};
