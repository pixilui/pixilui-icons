/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-discount{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-discount *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-discount .b{animation:pxi-discount-b .85s}@keyframes pxi-discount-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(143deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(134deg)}100%{transform:rotate(135deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-discount .q{animation:pxi-discount-q .85s}@keyframes pxi-discount-q{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:rotate(-14deg) scale(.7)}40%{transform:rotate(-14deg) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(6deg) scale(1.22)}84%{transform:scale(.98)}}}.pxi-discount .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDiscount = forwardRef(function IconDiscount2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-discount", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-discount ${className}` : "pxi pxi-discount",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M10.37 2.82A2.58 2.58 0 0 1 13.63 2.82L14.88 3.85A1.6 1.6 0 0 0 15.73 4.2L17.34 4.36A2.58 2.58 0 0 1 19.64 6.66L19.8 8.27A1.6 1.6 0 0 0 20.15 9.12L21.18 10.37A2.58 2.58 0 0 1 21.18 13.63L20.15 14.88A1.6 1.6 0 0 0 19.8 15.73L19.64 17.34A2.58 2.58 0 0 1 17.34 19.64L15.73 19.8A1.6 1.6 0 0 0 14.88 20.15L13.63 21.18A2.58 2.58 0 0 1 10.37 21.18L9.12 20.15A1.6 1.6 0 0 0 8.27 19.8L6.66 19.64A2.58 2.58 0 0 1 4.36 17.34L4.2 15.73A1.6 1.6 0 0 0 3.85 14.88L2.82 13.63A2.58 2.58 0 0 1 2.82 10.37L3.85 9.12A1.6 1.6 0 0 0 4.2 8.27L4.36 6.66A2.58 2.58 0 0 1 6.66 4.36L8.27 4.2A1.6 1.6 0 0 0 9.12 3.85Z" }),
          /* @__PURE__ */ jsxs("g", { className: "q", children: [
            /* @__PURE__ */ jsx("path", { className: "l", d: "M14.75 9.25L9.25 14.75" }),
            /* @__PURE__ */ jsx("path", { d: "M9.1 9.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.4 9.4L9.41 9.4" }),
            /* @__PURE__ */ jsx("path", { d: "M14.3 14.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.6 14.6L14.61 14.6" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconDiscount
};
