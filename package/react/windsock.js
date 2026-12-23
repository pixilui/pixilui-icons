/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-windsock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-windsock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-windsock .w{animation:pxi-windsock-w 1.1s}@keyframes pxi-windsock-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(34deg) scale(.92,.8)}28%{transform:rotate(34deg) scale(.92,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(-7deg) skewY(-3deg) scale(1.03,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(4deg) skewY(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(-2deg) skewY(-1deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-windsock .p{animation:pxi-windsock-p 1.1s}@keyframes pxi-windsock-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-windsock .w{transform-box:view-box;transform-origin:4px 8.6px}.pxi-windsock .p{transform-box:view-box;transform-origin:4px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWindsock = forwardRef(function IconWindsock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-windsock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-windsock ${className}` : "pxi pxi-windsock",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M4 2.25V21.75" }),
          /* @__PURE__ */ jsxs("g", { className: "w", children: [
            /* @__PURE__ */ jsx("path", { d: "M4 4.68A0.6 0.6 0 0 1 4.68 4.09L19.78 6.09A1.4 1.4 0 0 1 21 7.48L21 9.77A1.4 1.4 0 0 1 19.78 11.16L4.68 13.16A0.6 0.6 0 0 1 4 12.57Z" }),
            /* @__PURE__ */ jsx("path", { d: "M9.75 4.75V12.5M15.4 5.5V11.75" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconWindsock
};
