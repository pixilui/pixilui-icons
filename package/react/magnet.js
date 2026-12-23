/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-magnet{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-magnet *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-magnet .s{animation:pxi-magnet-s .78s calc(var(--i)*80ms)}@keyframes pxi-magnet-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(1.6px) scale(1,.3);opacity:0}19%,22%{transform:translateY(-2px) scale(1,.3);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{opacity:1}40%{transform:translateY(1.4px) scale(1,.4);opacity:0}41%,44%{transform:translateY(-2px) scale(1,.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}72%{transform:translateY(.5px) scale(1,1.2)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-magnet .m{animation:pxi-magnet-m .88s}@keyframes pxi-magnet-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(1px) scale(1.02,.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1.4px) rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(-.6px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(.2px) rotate(-1deg)}92%{transform:none}}}.pxi-magnet .m{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMagnet = forwardRef(function IconMagnet2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-magnet", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-magnet ${className}` : "pxi pxi-magnet",
        children: [
          /* @__PURE__ */ jsx("path", { className: "m", d: "M4 7.25H9.25V13.75A2.75 2.75 0 0 0 14.75 13.75V7.25H20V13.75A8 8 0 0 1 4 13.75ZM4 11.25H9.25M14.75 11.25H20" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "0" }, d: "M6.6 4.25V2.25" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "1" }, d: "M17.4 4.25V2.25" })
        ]
      }
    )
  ] });
});
export {
  IconMagnet
};
