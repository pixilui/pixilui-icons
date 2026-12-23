/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-street-lamp{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-street-lamp *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-street-lamp .r{animation:pxi-street-lamp-r 1.05s}@keyframes pxi-street-lamp-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(-2px) scale(1,0)}24%{transform:scale(1,0);animation-timing-function:steps(1)}28%{transform:scale(1,.8);animation-timing-function:steps(1)}34%{transform:scale(1,0);animation-timing-function:steps(1)}44%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(1px) scale(1,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-street-lamp .s{animation:pxi-street-lamp-s 1.05s}@keyframes pxi-street-lamp-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}24%{transform:scale(0);animation-timing-function:steps(1)}28%{transform:scale(.8);animation-timing-function:steps(1)}34%{transform:scale(0);animation-timing-function:steps(1)}44%{transform:translate(2px,-2px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translate(-.6px,1px) scale(1.19);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-street-lamp .t{animation:pxi-street-lamp-t 1.05s}@keyframes pxi-street-lamp-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}24%{transform:scale(0);animation-timing-function:steps(1)}28%{transform:scale(.8);animation-timing-function:steps(1)}34%{transform:scale(0);animation-timing-function:steps(1)}44%{transform:translate(-2px,-2px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translate(.4px,1px) scale(1.19);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-street-lamp .h{animation:pxi-street-lamp-h 1.05s}@keyframes pxi-street-lamp-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-street-lamp .p{animation:pxi-street-lamp-p 1.05s}@keyframes pxi-street-lamp-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}}.pxi-street-lamp .h{transform-box:view-box;transform-origin:17px 7.5px}.pxi-street-lamp .p{transform-box:view-box;transform-origin:7px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStreetLamp = forwardRef(function IconStreetLamp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-street-lamp", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-street-lamp ${className}` : "pxi pxi-street-lamp",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M7 21.5V8.25A5 5 0 0 1 12 3.25H12.75A4.25 4.25 0 0 1 17 7.5M4.25 21.5H9.75" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12.5 11.25A4.5 4.5 0 0 1 21.5 11.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M17 14.5V18" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M13.1 14.25L11.4 17.25" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M20.9 14.25L22.6 17.25" })
        ]
      }
    )
  ] });
});
export {
  IconStreetLamp
};
