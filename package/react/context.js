/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-context{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-context *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-context .t{animation:pxi-context-fan .6s}@keyframes pxi-context-fan{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(calc(var(--k)*-3.6px))}62%{transform:translateY(calc(var(--k)*.8px))}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconContext = forwardRef(function IconContext2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-context", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-context ${className}` : "pxi pxi-context",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--k": "1" }, d: "M11.22 2.65A1.7 1.7 0 0 1 12.78 2.65L19.67 6.18A1.2 1.2 0 0 1 19.67 8.32L12.78 11.85A1.7 1.7 0 0 1 11.22 11.85L4.33 8.32A1.2 1.2 0 0 1 4.33 6.18Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--k": ".5" }, d: "M3 12.1L11.22 16.35A1.7 1.7 0 0 0 12.78 16.35L21 12.1" }),
          /* @__PURE__ */ jsx("path", { d: "M3 16.85L11.22 21.1A1.7 1.7 0 0 0 12.78 21.1L21 16.85" })
        ]
      }
    )
  ] });
});
export {
  IconContext
};
