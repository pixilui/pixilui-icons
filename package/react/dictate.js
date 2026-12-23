/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dictate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dictate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dictate .c{animation:pxi-dictate-c .6s}@keyframes pxi-dictate-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-2.6px)}65%{transform:translateY(.6px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dictate .w{animation:pxi-rdraw .4s cubic-bezier(.23,1,.32,1) .12s both}[data-state=listening] .pxi-dictate .c{animation:pxi-dictate-l 1.1s ease-in-out infinite}@keyframes pxi-dictate-l{50%{transform:scale(1.1)}}@keyframes pxi-rdraw{0%{stroke-dashoffset:-1;opacity:0}1%{opacity:1}}}.pxi-dictate .w{stroke-dasharray:1}[data-pxi-paused] .pxi-dictate *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDictate = forwardRef(function IconDictate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dictate", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-dictate ${className}` : "pxi pxi-dictate",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8.25 6.25A3.75 3.75 0 0 1 12 2.5L12 2.5A3.75 3.75 0 0 1 15.75 6.25L15.75 11.25A3.75 3.75 0 0 1 12 15L12 15A3.75 3.75 0 0 1 8.25 11.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "0" }, d: "M12 18.75A7.25 7.25 0 0 1 4.75 11.5" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "1" }, d: "M12 18.75A7.25 7.25 0 0 0 19.25 11.5" }),
          /* @__PURE__ */ jsx("path", { d: "M12 18.75L12 21.75" })
        ]
      }
    )
  ] });
});
export {
  IconDictate
};
