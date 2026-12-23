/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dice{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dice *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dice .d{animation:pxi-dice-d .9s}@keyframes pxi-dice-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) scale(1.05,.92);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(-1.8px) rotate(110deg) scale(.84);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(.6px) rotate(184deg) scale(1.05,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(-.5px) rotate(178deg) scale(1)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dice .n{animation:pxi-dice-n .9s}@keyframes pxi-dice-n{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.12)}94%{transform:none}}}.pxi-dice .d{transform-box:view-box;transform-origin:12px 12px}.pxi-dice .n{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDice = forwardRef(function IconDice2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dice", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-dice ${className}` : "pxi pxi-dice",
        children: /* @__PURE__ */ jsxs("g", { className: "d", children: [
          /* @__PURE__ */ jsx("path", { d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M7.95 8.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.25 8.25L8.26 8.25M15.45 8.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.75 8.25L15.76 8.25M11.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 12L12.01 12M7.95 15.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.25 15.75L8.26 15.75M15.45 15.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.75 15.75L15.76 15.75" })
        ] })
      }
    )
  ] });
});
export {
  IconDice
};
