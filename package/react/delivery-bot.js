/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-delivery-bot{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-delivery-bot *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-delivery-bot .b{animation:pxi-delivery-bot-b 1.1s}@keyframes pxi-delivery-bot-b{0%{animation-timing-function:ease-in-out}12%{transform:translateY(-1.3px) rotate(-2.5deg);animation-timing-function:ease-in-out}24%{transform:translateY(.3px) rotate(2deg);animation-timing-function:ease-in-out}36%{transform:translateY(-1.3px) rotate(-2.5deg);animation-timing-function:ease-in-out}48%{transform:translateY(.3px) rotate(2deg);animation-timing-function:ease-in-out}60%{transform:translateY(-1px) rotate(-1.5deg);animation-timing-function:ease-in-out}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-delivery-bot .w{animation:pxi-delivery-bot-w .7s calc(var(--i)*110ms)}@keyframes pxi-delivery-bot-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(.3px) scale(1.06,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}75%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-delivery-bot .f{animation:pxi-delivery-bot-f 1.1s}@keyframes pxi-delivery-bot-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:skewY(14deg) scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:skewY(-12deg) scale(1.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:skewY(14deg) scale(.75,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:skewY(-8deg) scale(1.08,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-delivery-bot .b{transform-box:view-box;transform-origin:10px 17px}.pxi-delivery-bot .f{transform-box:view-box;transform-origin:18px 5.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDeliveryBot = forwardRef(function IconDeliveryBot2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-delivery-bot", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-delivery-bot ${className}` : "pxi pxi-delivery-bot",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 11.75A3 3 0 0 1 5.5 8.75L15 8.75A3 3 0 0 1 18 11.75L18 13.75A3 3 0 0 1 15 16.75L5.5 16.75A3 3 0 0 1 2.5 13.75Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M2.75 12H17.75" }),
            /* @__PURE__ */ jsx("path", { d: "M18 13.5V4.25" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M18 4.25H22V7H18" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "0" }, d: "M3.1 19a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "1" }, d: "M8.35 19a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "2" }, d: "M13.6 19a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconDeliveryBot
};
