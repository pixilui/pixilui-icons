/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-edge-network{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-edge-network *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-edge-network .c{animation:pxi-edge-network-c 1.05s}@keyframes pxi-edge-network-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.12)}28%{transform:scale(1.12);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.06)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-edge-network .l{animation:pxi-edge-network-l 1.05s}@keyframes pxi-edge-network-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.45);opacity:0}34%{transform:scale(.45);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}60%{transform:scale(1.05)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-edge-network .p{animation:pxi-edge-network-p 1.05s}@keyframes pxi-edge-network-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translate(4.5px,4.5px) scale(.4);opacity:0}30%{transform:translate(4.5px,4.5px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}58%{transform:translate(-0.9px,-0.9px) scale(1.12)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-edge-network .q{animation:pxi-edge-network-q 1.05s}@keyframes pxi-edge-network-q{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translate(-4.5px,4.5px) scale(.4);opacity:0}30%{transform:translate(-4.5px,4.5px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}58%{transform:translate(0.9px,-0.9px) scale(1.12)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-edge-network .r{animation:pxi-edge-network-r 1.05s}@keyframes pxi-edge-network-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translate(4.5px,-4.5px) scale(.4);opacity:0}30%{transform:translate(4.5px,-4.5px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}58%{transform:translate(-0.9px,0.9px) scale(1.12)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-edge-network .s{animation:pxi-edge-network-s 1.05s}@keyframes pxi-edge-network-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translate(-4.5px,-4.5px) scale(.4);opacity:0}30%{transform:translate(-4.5px,-4.5px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}58%{transform:translate(0.9px,0.9px) scale(1.12)}78%{transform:none}}}.pxi-edge-network .l{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEdgeNetwork = forwardRef(function IconEdgeNetwork2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-edge-network", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-edge-network ${className}` : "pxi pxi-edge-network",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8 12a4 4 0 1 1 8 0a4 4 0 1 1 -8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M9.2 9.2L6.6 6.6M14.8 9.2L17.4 6.6M9.2 14.8L6.6 17.4M14.8 14.8L17.4 17.4" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M3 5a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "q", d: "M17 5a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M3 19a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17 19a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconEdgeNetwork
};
