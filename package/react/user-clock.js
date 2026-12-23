/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-user-clock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-clock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-clock .m{animation:pxi-user-clock-m 1.1s}@keyframes pxi-user-clock-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(748deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(714deg)}95%{transform:rotate(720deg)}100%{transform:rotate(720deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-clock .h{animation:pxi-user-clock-h 1.1s}@keyframes pxi-user-clock-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateX(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-clock .b{animation:pxi-user-clock-b 1.1s}@keyframes pxi-user-clock-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:skewX(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:skewX(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}}.pxi-user-clock .m{transform-box:view-box;transform-origin:17.6px 17.4px}.pxi-user-clock .b{transform-box:view-box;transform-origin:10.75px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUserClock = forwardRef(function IconUserClock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-user-clock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-user-clock ${className}` : "pxi pxi-user-clock",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 20.75C2.75 16.8 6.1 14.2 10.75 14.2C11.4 14.2 12 14.25 12.6 14.35" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M13.25 17.4a4.35 4.35 0 1 1 8.7 0a4.35 4.35 0 1 1 -8.7 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M17.6 15V17.4L19 18.4" })
        ]
      }
    )
  ] });
});
export {
  IconUserClock
};
