/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-listening{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-listening *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-listening path{animation:pxi-listening-wave .8s ease-in-out calc(var(--i)*60ms)}:is([data-working],[aria-busy=true]) .pxi-listening path{animation:pxi-listening-wave .9s ease-in-out calc(var(--i)*70ms) infinite}@keyframes pxi-listening-wave{40%{transform:scaleY(.3)}75%{transform:scaleY(1.1)}}}[data-pxi-paused] .pxi-listening *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconListening = forwardRef(function IconListening2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-listening", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-listening ${className}` : "pxi pxi-listening",
        children: [
          /* @__PURE__ */ jsx("path", { style: { "--i": "0" }, d: "M3 10.75L3 13.25" }),
          /* @__PURE__ */ jsx("path", { style: { "--i": "1" }, d: "M6 7.5L6 16.5" }),
          /* @__PURE__ */ jsx("path", { style: { "--i": "2" }, d: "M9 4.25L9 19.75" }),
          /* @__PURE__ */ jsx("path", { style: { "--i": "3" }, d: "M12 9L12 15" }),
          /* @__PURE__ */ jsx("path", { style: { "--i": "4" }, d: "M15 6L15 18" }),
          /* @__PURE__ */ jsx("path", { style: { "--i": "5" }, d: "M18 8.25L18 15.75" }),
          /* @__PURE__ */ jsx("path", { style: { "--i": "6" }, d: "M21 10.75L21 13.25" })
        ]
      }
    )
  ] });
});
export {
  IconListening
};
