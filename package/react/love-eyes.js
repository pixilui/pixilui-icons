/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-love-eyes{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-love-eyes *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-love-eyes .e{animation:pxi-love-eyes-e .86s calc(var(--i)*50ms)}@keyframes pxi-love-eyes-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1.2)}42%{transform:scale(.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.19)}78%{transform:scale(.96)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-love-eyes .f{animation:pxi-love-eyes-f 1s}@keyframes pxi-love-eyes-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-1.6px) rotate(-7deg)}40%{transform:translateY(.4px) rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.6px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-love-eyes .m{animation:pxi-love-eyes-m 1s}@keyframes pxi-love-eyes-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1.15,1.25)}56%{transform:scale(1.15,1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-love-eyes .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLoveEyes = forwardRef(function IconLoveEyes2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-love-eyes", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-love-eyes ${className}` : "pxi pxi-love-eyes",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", style: { "--i": "0" }, d: "M8.4 11.08C8.09 11.08 6.45 9.98 6.45 8.89C6.45 8.23 6.92 7.8 7.43 7.8C7.85 7.8 8.21 8.04 8.4 8.43C8.6 8.04 8.95 7.8 9.38 7.8C9.88 7.8 10.35 8.23 10.35 8.89C10.35 9.98 8.71 11.08 8.4 11.08Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", style: { "--i": "1" }, d: "M15.6 11.08C15.29 11.08 13.65 9.98 13.65 8.89C13.65 8.23 14.12 7.8 14.62 7.8C15.05 7.8 15.4 8.04 15.6 8.43C15.79 8.04 16.15 7.8 16.57 7.8C17.08 7.8 17.55 8.23 17.55 8.89C17.55 9.98 15.91 11.08 15.6 11.08Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M8 14.75A4.9 4.9 0 0 0 16 14.75" })
        ] })
      }
    )
  ] });
});
export {
  IconLoveEyes
};
