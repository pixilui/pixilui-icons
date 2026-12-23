/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-stream{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stream *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stream .l{animation:pxi-draw .24s cubic-bezier(.23,1,.32,1) calc(var(--i)*80ms) both}:is([data-working],[aria-busy=true]) .pxi-stream .l{animation:pxi-stream-type 1.6s calc(var(--i)*140ms) infinite backwards}@keyframes pxi-stream-type{0%{stroke-dashoffset:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}20%,80%{stroke-dashoffset:0;opacity:1}95%,to{stroke-dashoffset:0;opacity:0}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-stream .l{stroke-dasharray:1}[data-pxi-paused] .pxi-stream *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStream = forwardRef(function IconStream2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-stream", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-stream ${className}` : "pxi pxi-stream",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M3 4.5L21 4.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M3 9.5L15 9.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "2" }, d: "M3 14.5L21 14.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "3" }, d: "M3 19.5L11 19.5" })
        ]
      }
    )
  ] });
});
export {
  IconStream
};
