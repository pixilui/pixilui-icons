/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-reinforcement{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-reinforcement *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reinforcement .b{animation:pxi-reinforcement-b 1.2s}@keyframes pxi-reinforcement-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.6px) scale(1.15,.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translate(8px,-7.5px) rotate(120deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(8.2px,-7px) rotate(140deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translate(3px,.5px) rotate(40deg) scale(1.12,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translate(1.2px,-2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:translateY(.3px) scale(1.08,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reinforcement .s{animation:pxi-reinforcement-s 1.2s}@keyframes pxi-reinforcement-s{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:rotate(-20deg) scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(80deg) scale(1.18);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(70deg) scale(.95)}92%{transform:rotate(72deg)}100%{transform:rotate(72deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reinforcement .t{animation:pxi-reinforcement-t 1.2s}@keyframes pxi-reinforcement-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(.4);opacity:0}20%{transform:translate(-2px,4px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{opacity:1}42%{transform:scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reinforcement .g{animation:pxi-reinforcement-g 1.2s}@keyframes pxi-reinforcement-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(.94,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.03,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-reinforcement .s{transform-box:view-box;transform-origin:17px 7.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconReinforcement = forwardRef(function IconReinforcement2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-reinforcement", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-reinforcement ${className}` : "pxi pxi-reinforcement",
        children: [
          /* @__PURE__ */ jsx("path", { className: "g", d: "M2.5 21H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 17.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M16.59 3.48A0.45 0.45 0 0 1 17.41 3.48L18.25 5.36A0.2 0.2 0 0 0 18.41 5.48L20.46 5.69A0.45 0.45 0 0 1 20.71 6.48L19.18 7.85A0.2 0.2 0 0 0 19.12 8.04L19.55 10.06A0.45 0.45 0 0 1 18.88 10.54L17.1 9.51A0.2 0.2 0 0 0 16.9 9.51L15.12 10.54A0.45 0.45 0 0 1 14.45 10.06L14.88 8.04A0.2 0.2 0 0 0 14.82 7.85L13.29 6.48A0.45 0.45 0 0 1 13.54 5.69L15.59 5.48A0.2 0.2 0 0 0 15.75 5.36Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M6.5 11C7.3 9.3 8.4 8.1 9.8 7.4" })
        ]
      }
    )
  ] });
});
export {
  IconReinforcement
};
