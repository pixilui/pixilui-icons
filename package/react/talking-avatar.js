/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-talking-avatar{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-talking-avatar *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-talking-avatar .m{animation:pxi-talking-avatar-m 1.1s}@keyframes pxi-talking-avatar-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}10%{transform:scale(.8,1.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1.1,.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.8,1.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(1.1,.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(.75,1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1.1,.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-talking-avatar .h{animation:pxi-talking-avatar-h 1.1s}@keyframes pxi-talking-avatar-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-.4px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(.3px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-talking-avatar .w{animation:pxi-talking-avatar-w .7s calc(var(--i)*90ms)}@keyframes pxi-talking-avatar-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{opacity:0}16%{transform:translateX(-3.4px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{opacity:1}62%{transform:translateX(.6px) scale(1.1)}100%{transform:translateX(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-talking-avatar .e{animation:pxi-talking-avatar-e 1.1s}@keyframes pxi-talking-avatar-e{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1)}100%{transform:none}}}.pxi-talking-avatar .h{transform-box:view-box;transform-origin:9px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTalkingAvatar = forwardRef(function IconTalkingAvatar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-talking-avatar", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-talking-avatar ${className}` : "pxi pxi-talking-avatar",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.75 7A4 4 0 0 1 6.75 3L11.25 3A4 4 0 0 1 15.25 7L15.25 17A4 4 0 0 1 11.25 21L6.75 21A4 4 0 0 1 2.75 17Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M6.6 9.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.9 9.5L6.91 9.5M10.8 9.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.1 9.5L11.11 9.5" }),
            /* @__PURE__ */ jsx("path", { className: "m", d: "M6.7 14.25A2.3 1.5 0 1 1 11.3 14.25A2.3 1.5 0 1 1 6.7 14.25Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "0" }, d: "M18.15 9.23A4.5 4.5 0 0 1 18.15 14.77" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "1" }, d: "M20.83 7.14A7.9 7.9 0 0 1 20.83 16.86" })
        ]
      }
    )
  ] });
});
export {
  IconTalkingAvatar
};
