/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-delivery{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-delivery *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-delivery .t{animation:pxi-delivery-t .85s}@keyframes pxi-delivery-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-.9px) rotate(-3.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(1.4px) rotate(-1deg)}58%{transform:translate(1.5px,-1.3px) rotate(2deg)}76%{transform:translate(.5px,.4px) rotate(-.6deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-delivery .v{animation:pxi-delivery-v .85s}@keyframes pxi-delivery-v{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(1.2px,-1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateX(.8px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-delivery .w{animation:pxi-delivery-w .85s}@keyframes pxi-delivery-w{0%,48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translate(1.2px,-1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateX(.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-delivery .s{animation:pxi-delivery-s .62s calc(var(--i)*75ms)}@keyframes pxi-delivery-s{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{stroke-dashoffset:1;opacity:1}41%{opacity:0}48%{stroke-dashoffset:-1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}to{stroke-dashoffset:0}}}.pxi-delivery [pathLength]{stroke-dasharray:1}.pxi-delivery .t{transform-box:view-box;transform-origin:8.7px 17.7px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDelivery = forwardRef(function IconDelivery2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-delivery", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-delivery ${className}` : "pxi pxi-delivery",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", style: { "--i": "0" }, d: "M1.75 8.25H5.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", style: { "--i": "1" }, d: "M.9 11.5H4" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", style: { "--i": "2" }, d: "M1.75 14.75H4" }),
          /* @__PURE__ */ jsx("g", { className: "t", children: /* @__PURE__ */ jsx("path", { d: "M5 4.75H12.4A2.6 2.6 0 0 1 15 7.35V17.25H11.25M15 9H17.3A2.6 2.6 0 0 1 19.5 10.25L21.7 13.7A2.6 2.6 0 0 1 22.1 15.1V15.25A2 2 0 0 1 20.75 17.15" }) }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M6.4 17.7a2.3 2.3 0 1 1 4.6 0a2.3 2.3 0 1 1 -4.6 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M16 17.7a2.3 2.3 0 1 1 4.6 0a2.3 2.3 0 1 1 -4.6 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconDelivery
};
