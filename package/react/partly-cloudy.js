/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-partly-cloudy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-partly-cloudy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-partly-cloudy .c{animation:pxi-partly-cloudy-c .95s}@keyframes pxi-partly-cloudy-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translate(-1px,-.6px)}36%{transform:translate(-1px,-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(1.6px,.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-partly-cloudy .s{animation:pxi-partly-cloudy-s .95s}@keyframes pxi-partly-cloudy-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translate(1.6px,1.8px) scale(.86)}38%{transform:translate(1.6px,1.8px) scale(.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translate(-.5px,-.5px) scale(1.05)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-partly-cloudy .r{animation:pxi-partly-cloudy-r .95s}@keyframes pxi-partly-cloudy-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.6);opacity:0}21%,46%{transform:rotate(-20deg) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}72%{transform:rotate(4deg) scale(1.1)}90%{transform:none}}}.pxi-partly-cloudy .s{transform-box:view-box;transform-origin:8.4px 8.8px}.pxi-partly-cloudy .r{transform-box:view-box;transform-origin:8.4px 8.8px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPartlyCloudy = forwardRef(function IconPartlyCloudy2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-partly-cloudy", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-partly-cloudy ${className}` : "pxi pxi-partly-cloudy",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8.25 20.25A4.1 4.1 0 0 1 7.75 12.1A5.4 5.4 0 0 1 18.2 12.9A3.7 3.7 0 0 1 17.75 20.25Z" }),
          /* @__PURE__ */ jsx("g", { className: "s", children: /* @__PURE__ */ jsx("path", { d: "M5.4 9.9A4 4 0 1 1 12.1 6.9" }) }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M8.5 1.75V2.25M3.2 4L3.6 4.4M1.25 9H1.75M13.6 4.2L13.9 3.9" })
        ]
      }
    )
  ] });
});
export {
  IconPartlyCloudy
};
