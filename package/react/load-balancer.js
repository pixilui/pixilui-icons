/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-load-balancer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-load-balancer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-load-balancer .w{animation:pxi-load-balancer-w 1.05s}@keyframes pxi-load-balancer-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-load-balancer .t{animation:pxi-load-balancer-t 1.05s}@keyframes pxi-load-balancer-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-load-balancer .a{animation:pxi-load-balancer-a 1.05s}@keyframes pxi-load-balancer-a{0%,12%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.3)}44%{transform:scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:scale(1.08)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-load-balancer .b{animation:pxi-load-balancer-b 1.05s}@keyframes pxi-load-balancer-b{0%,20%{transform:scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.9)}38%{transform:scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.3)}74%{transform:none}}}.pxi-load-balancer .w{transform-box:view-box;transform-origin:12px 8px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLoadBalancer = forwardRef(function IconLoadBalancer2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-load-balancer", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-load-balancer ${className}` : "pxi pxi-load-balancer",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M8.25 4.5A2 2 0 0 1 10.25 2.5L13.75 2.5A2 2 0 0 1 15.75 4.5L15.75 6.25A2 2 0 0 1 13.75 8.25L10.25 8.25A2 2 0 0 1 8.25 6.25Z" }),
          /* @__PURE__ */ jsxs("g", { className: "w", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 8.25V11.75M5 16V14.75A3 3 0 0 1 8 11.75H16A3 3 0 0 1 19 14.75V16" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M2.4 18.75a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "b", d: "M16.4 18.75a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconLoadBalancer
};
