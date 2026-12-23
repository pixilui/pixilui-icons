/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pizza{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pizza *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pizza .s{animation:pxi-pizza-s .95s}@keyframes pxi-pizza-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(1.4px) rotate(-14deg) scale(1,.95)}28%{transform:translateY(1.4px) rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(-1px) rotate(9deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(-2deg)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pizza .d{animation:pxi-pizza-d .56s calc(var(--i)*90ms)}@keyframes pxi-pizza-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(1px)}58%{transform:translateY(-2px) scale(1.6);animation-timing-function:cubic-bezier(.55,0,1,.45)}86%{transform:translateY(.4px)}100%{transform:translateY(0) scale(1)}}}.pxi-pizza .s{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPizza = forwardRef(function IconPizza2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pizza", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pizza ${className}` : "pxi pxi-pizza",
        children: /* @__PURE__ */ jsxs("g", { className: "s", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.4 7.4C8.8 3.9 15.2 3.9 20.6 7.4L13.3 20.6A1.5 1.5 0 0 1 10.7 20.6Z" }),
          /* @__PURE__ */ jsx("path", { d: "M5.2 10.6C9.6 8.1 14.4 8.1 18.8 10.6" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M9.45 12.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.75 12.75L9.76 12.75" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M13.45 13a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM13.75 13L13.76 13" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M11.45 16.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.75 16.5L11.76 16.5" })
        ] })
      }
    )
  ] });
});
export {
  IconPizza
};
