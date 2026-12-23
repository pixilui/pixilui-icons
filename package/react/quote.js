/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-quote{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-quote *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-quote .q{animation:pxi-quote-q .45s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*100ms) both}@keyframes pxi-quote-q{from{transform:translateY(-4px) rotate(-20deg) scale(.4);opacity:0}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-quote .b{animation:pxi-quote-b .6s}@keyframes pxi-quote-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scale(.92) rotate(-3deg)}65%{transform:scale(1.03)}}}.pxi-quote .b{transform-origin:20% 90%}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconQuote = forwardRef(function IconQuote2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-quote", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-quote ${className}` : "pxi pxi-quote",
        children: /* @__PURE__ */ jsxs("g", { className: "z", children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "0" }, d: "M6.9 8.6A1.2 1.2 0 0 1 8.1 7.4L9.45 7.4A1.2 1.2 0 0 1 10.65 8.6L10.65 9.95A1.2 1.2 0 0 1 9.45 11.15L8.1 11.15A1.2 1.2 0 0 1 6.9 9.95ZM10.65 9.9C10.65 11.9 9.7 13.2 8 13.9" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "1" }, d: "M13.4 8.6A1.2 1.2 0 0 1 14.6 7.4L15.95 7.4A1.2 1.2 0 0 1 17.15 8.6L17.15 9.95A1.2 1.2 0 0 1 15.95 11.15L14.6 11.15A1.2 1.2 0 0 1 13.4 9.95ZM17.15 9.9C17.15 11.9 16.2 13.2 14.5 13.9" })
        ] })
      }
    )
  ] });
});
export {
  IconQuote
};
