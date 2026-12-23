/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-wave-hand{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-wave-hand *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wave-hand .h{animation:pxi-wave-hand-h 1.05s}@keyframes pxi-wave-hand-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wave-hand .a{animation:pxi-wave-hand-a 1.05s}@keyframes pxi-wave-hand-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(1.4);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:scale(1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wave-hand .b{animation:pxi-wave-hand-b 1.05s}@keyframes pxi-wave-hand-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-wave-hand .h{transform-box:view-box;transform-origin:12.5px 21px}.pxi-wave-hand .a{transform-box:view-box;transform-origin:12.5px 14px}.pxi-wave-hand .b{transform-box:view-box;transform-origin:12.5px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWaveHand = forwardRef(function IconWaveHand2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-wave-hand", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-wave-hand ${className}` : "pxi pxi-wave-hand",
        children: [
          /* @__PURE__ */ jsx("g", { className: "h", children: /* @__PURE__ */ jsx("path", { d: "M7.4 13.5L4.9 9.2A1.45 1.45 0 0 1 7.4 7.75L9.6 11.5L6.9 6.8A1.45 1.45 0 0 1 9.4 5.35L12 9.9L10.1 6.6A1.45 1.45 0 0 1 12.6 5.15L15.6 10.3L15.4 8A1.5 1.5 0 0 1 18.4 7.6L19.6 13.2A6.82 6.82 0 0 1 7.03 18.05L3.6 12.12A1.3 1.3 0 0 1 5.85 10.82" }) }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.5 16.75A6.5 6.5 0 0 0 5.25 21" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16.5 3A6 6 0 0 1 20.5 5.25" })
        ]
      }
    )
  ] });
});
export {
  IconWaveHand
};
