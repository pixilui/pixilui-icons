/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tokens{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tokens *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tokens .g{animation:pxi-tokens-flip .7s}@keyframes pxi-tokens-flip{0%{animation-timing-function:ease-in}25%{transform:translateY(-2.5px) scaleX(0);animation-timing-function:ease-out}50%{transform:translateY(-3px);animation-timing-function:ease-in}75%{transform:translateY(-1.5px) scaleX(0);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTokens = forwardRef(function IconTokens2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tokens", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tokens ${className}` : "pxi pxi-tokens",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { d: "M11.15 8.35A1.2 1.2 0 0 1 12.85 8.35L15.65 11.15A1.2 1.2 0 0 1 15.65 12.85L12.85 15.65A1.2 1.2 0 0 1 11.15 15.65L8.35 12.85A1.2 1.2 0 0 1 8.35 11.15Z" }),
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" })
        ] })
      }
    )
  ] });
});
export {
  IconTokens
};
