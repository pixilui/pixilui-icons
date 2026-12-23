/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-water{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-water *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-water .w{animation:pxi-water-w .82s calc(var(--i)*110ms)}@keyframes pxi-water-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(2px) scale(1,-.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(-2px) scale(1,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateX(.8px) scale(1,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWater = forwardRef(function IconWater2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-water", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-water ${className}` : "pxi pxi-water",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "0" }, d: "M2.25 6.25C4.7 3.25 6.6 3.25 8.75 6.25C10.9 9.25 13 9.25 15.25 6.25C17.5 3.25 19.4 3.25 21.75 6.25" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "1" }, d: "M2.25 12C4.7 9 6.6 9 8.75 12C10.9 15 13 15 15.25 12C17.5 9 19.4 9 21.75 12" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "2" }, d: "M2.25 17.75C4.7 14.75 6.6 14.75 8.75 17.75C10.9 20.75 13 20.75 15.25 17.75C17.5 14.75 19.4 14.75 21.75 17.75" })
        ]
      }
    )
  ] });
});
export {
  IconWater
};
