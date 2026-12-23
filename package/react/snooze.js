/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-snooze{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-snooze *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snooze .z{animation:pxi-snooze-z .72s calc(var(--i)*110ms)}@keyframes pxi-snooze-z{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translate(1.6px,-2.4px) rotate(10deg);opacity:0}31%,34%{transform:translate(-2.4px,3px) rotate(-12deg) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}72%{transform:translate(.4px,-.6px) rotate(4deg) scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSnooze = forwardRef(function IconSnooze2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-snooze", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-snooze ${className}` : "pxi pxi-snooze",
        children: [
          /* @__PURE__ */ jsx("path", { className: "z", style: { "--i": "0" }, d: "M3 11.75L9.63 11.75A0.4 0.4 0 0 1 9.93 12.41L3.57 19.84A0.4 0.4 0 0 0 3.87 20.5L10.5 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "z", style: { "--i": "1" }, d: "M12.25 6.75L16.4 6.75A0.4 0.4 0 0 1 16.7 7.41L12.8 12.09A0.4 0.4 0 0 0 13.1 12.75L17.25 12.75" }),
          /* @__PURE__ */ jsx("path", { className: "z", style: { "--i": "2" }, d: "M18 3L20.62 3A0.4 0.4 0 0 1 20.92 3.66L18.58 6.34A0.4 0.4 0 0 0 18.88 7L21.5 7" })
        ]
      }
    )
  ] });
});
export {
  IconSnooze
};
