/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-volcano{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-volcano *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volcano .m{animation:pxi-volcano-m 1.1s}@keyframes pxi-volcano-m{0%{animation-timing-function:ease-in-out}7%{transform:translateX(-1.4px) rotate(-1.5deg);animation-timing-function:ease-in-out}14%{transform:translateX(1.4px) rotate(1.5deg);animation-timing-function:ease-in-out}21%{transform:translateX(-1.4px) rotate(-1.5deg);animation-timing-function:ease-in-out}28%{transform:translateX(1.4px) rotate(1.5deg);animation-timing-function:ease-in-out}35%{transform:scale(1.05,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(.96,1.08)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volcano .c{animation:pxi-volcano-c 1.1s}@keyframes pxi-volcano-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(1,0)}34%{transform:translateY(4px) scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-1px) scale(1,1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(.4px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volcano .a{animation:pxi-volcano-a 1.1s}@keyframes pxi-volcano-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}34%{transform:translate(3px,4px) scale(.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translate(-1px,-1px) scale(1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(.6px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volcano .b{animation:pxi-volcano-b 1.1s}@keyframes pxi-volcano-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}36%{transform:translate(-3px,4px) scale(.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(1px,-1px) scale(1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(.6px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volcano .l{animation:pxi-volcano-l 1.1s}@keyframes pxi-volcano-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1,1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}}.pxi-volcano .m{transform-box:view-box;transform-origin:12px 21.25px}.pxi-volcano .l{transform-box:view-box;transform-origin:12px 11px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVolcano = forwardRef(function IconVolcano2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-volcano", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-volcano ${className}` : "pxi pxi-volcano",
        children: [
          /* @__PURE__ */ jsx("path", { className: "m", d: "M2 21.25L7.6 11.5A1.75 1.75 0 0 1 9.1 10.6H14.9A1.75 1.75 0 0 1 16.4 11.5L22 21.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M8 10.9C8.5 13 9.4 15.25 10.4 15.25C11.5 15.25 11.2 13 12.3 13C13.4 13 13.4 14.4 14.4 14.25C15.4 14.1 15.6 12.3 15.9 10.9" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12 7.5V3" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.25 7.75L6 4.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.75 7.75L18 4.5" })
        ]
      }
    )
  ] });
});
export {
  IconVolcano
};
