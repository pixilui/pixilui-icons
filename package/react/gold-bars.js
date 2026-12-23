/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-gold-bars{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gold-bars *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gold-bars .a{animation:pxi-gold-bars-a 1.05s}@keyframes pxi-gold-bars-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.5px) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-4.4px) rotate(-15deg)}42%{transform:translateY(-4.4px) rotate(-15deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(.8px) scale(1.1,.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.7px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gold-bars .b{animation:pxi-gold-bars-b 1.05s}@keyframes pxi-gold-bars-b{0%,55%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translate(-1.4px,-1.4px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateY(.5px) scale(1.06,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gold-bars .c{animation:pxi-gold-bars-c 1.05s}@keyframes pxi-gold-bars-c{0%,55%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translate(1.4px,-1.4px) rotate(9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateY(.5px) scale(1.06,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}}.pxi-gold-bars .b{transform-box:view-box;transform-origin:6.6px 19.75px}.pxi-gold-bars .c{transform-box:view-box;transform-origin:17.4px 19.75px}.pxi-gold-bars .a{transform-box:view-box;transform-origin:12px 10.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGoldBars = forwardRef(function IconGoldBars2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-gold-bars", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-gold-bars ${className}` : "pxi pxi-gold-bars",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.84 5.36A1.2 1.2 0 0 1 9.99 4.5L14.01 4.5A1.2 1.2 0 0 1 15.16 5.36L16.24 8.96A1.2 1.2 0 0 1 15.09 10.5L8.91 10.5A1.2 1.2 0 0 1 7.76 8.96Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3.44 14.61A1.2 1.2 0 0 1 4.59 13.75L8.61 13.75A1.2 1.2 0 0 1 9.76 14.61L10.84 18.21A1.2 1.2 0 0 1 9.69 19.75L3.51 19.75A1.2 1.2 0 0 1 2.36 18.21Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M14.24 14.61A1.2 1.2 0 0 1 15.39 13.75L19.41 13.75A1.2 1.2 0 0 1 20.56 14.61L21.64 18.21A1.2 1.2 0 0 1 20.49 19.75L14.31 19.75A1.2 1.2 0 0 1 13.16 18.21Z" })
        ]
      }
    )
  ] });
});
export {
  IconGoldBars
};
