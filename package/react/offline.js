/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-offline{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-offline *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=offline],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-offline .a{animation:pxi-offline-a .7s calc(var(--i)*120ms) both}@keyframes pxi-offline-a{30%,60%{opacity:.1}45%{opacity:.7}}:is([data-state=offline],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-offline .x{animation:pxi-offline-x .5s cubic-bezier(.34,1.56,.64,1) .3s both}@keyframes pxi-offline-x{from{transform:rotate(-90deg) scale(0)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconOffline = forwardRef(function IconOffline2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-offline", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-offline ${className}` : "pxi pxi-offline",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "0" }, d: "M2.25 8.75A14.5 14.5 0 0 1 21.75 8.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "1" }, d: "M5.75 13A9.25 9.25 0 0 1 18.25 13" }),
          /* @__PURE__ */ jsx("g", { className: "x", children: /* @__PURE__ */ jsx("path", { d: "M9.75 15.75L14.25 20.25M14.25 15.75L9.75 20.25" }) })
        ]
      }
    )
  ] });
});
export {
  IconOffline
};
