/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-walkie-talkie{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-walkie-talkie *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-walkie-talkie .w{animation:pxi-walkie-talkie-w 1s}@keyframes pxi-walkie-talkie-w{0%{animation-timing-function:ease-in-out}7%{transform:translateX(-1px) rotate(-6deg);animation-timing-function:ease-in-out}14%{transform:translateX(1px) rotate(6deg);animation-timing-function:ease-in-out}21%{transform:translateX(-1px) rotate(-6deg);animation-timing-function:ease-in-out}28%{transform:translateX(1px) rotate(5deg);animation-timing-function:ease-in-out}35%{transform:none}52%{transform:none;animation-timing-function:ease-in-out}59%{transform:translateX(-1px) rotate(-5deg);animation-timing-function:ease-in-out}66%{transform:translateX(1px) rotate(5deg);animation-timing-function:ease-in-out}73%{transform:translateX(-.6px) rotate(-2deg);animation-timing-function:ease-in-out}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-walkie-talkie .s{animation:pxi-walkie-talkie-s 1s}@keyframes pxi-walkie-talkie-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.6)}30%{transform:scale(1.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:none}58%{transform:scale(1.15)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-walkie-talkie .l{animation:pxi-walkie-talkie-l 1s}@keyframes pxi-walkie-talkie-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1.4,1)}46%{transform:none}58%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:scale(1.2,1)}92%{transform:none}}}.pxi-walkie-talkie .w{transform-box:view-box;transform-origin:12px 22px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWalkieTalkie = forwardRef(function IconWalkieTalkie2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-walkie-talkie", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-walkie-talkie ${className}` : "pxi pxi-walkie-talkie",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { d: "M6.25 11A3 3 0 0 1 9.25 8L14.75 8A3 3 0 0 1 17.75 11L17.75 19A3 3 0 0 1 14.75 22L9.25 22A3 3 0 0 1 6.25 19Z" }),
          /* @__PURE__ */ jsx("path", { d: "M9.5 8V2.25" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M14.25 8V5.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M9.5 12.15A0.9 0.9 0 0 1 10.4 11.25L13.6 11.25A0.9 0.9 0 0 1 14.5 12.15L14.5 13.6A0.9 0.9 0 0 1 13.6 14.5L10.4 14.5A0.9 0.9 0 0 1 9.5 13.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M10.25 18.5H13.75" })
        ] })
      }
    )
  ] });
});
export {
  IconWalkieTalkie
};
