/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-gradient{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gradient *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gradient .q{animation:pxi-gradient-q .56s calc(var(--i)*120ms)}@keyframes pxi-gradient-q{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:scale(0)}34%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.6)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gradient .f{animation:pxi-gradient-f .95s}@keyframes pxi-gradient-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGradient = forwardRef(function IconGradient2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-gradient", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-gradient ${className}` : "pxi pxi-gradient",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "0" }, d: "M6.95 7.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.25 7.5L7.26 7.5" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "0" }, d: "M6.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.25 12L7.26 12" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "0" }, d: "M6.95 16.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.25 16.5L7.26 16.5" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "1" }, d: "M10.7 9.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11 9.75L11.01 9.75" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "1" }, d: "M10.7 14.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11 14.25L11.01 14.25" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "2" }, d: "M13.95 7.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.25 7.5L14.26 7.5" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "2" }, d: "M13.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.25 12L14.26 12" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "2" }, d: "M13.95 16.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.25 16.5L14.26 16.5" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "3" }, d: "M16.95 9.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.25 9.75L17.26 9.75" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "3" }, d: "M16.95 14.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.25 14.25L17.26 14.25" })
        ]
      }
    )
  ] });
});
export {
  IconGradient
};
