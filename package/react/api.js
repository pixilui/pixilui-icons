/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-api{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-api *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api .l{animation:pxi-draw .28s cubic-bezier(.23,1,.32,1) calc(var(--i)*110ms) both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-api .l{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconApi = forwardRef(function IconApi2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-api", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-api ${className}` : "pxi pxi-api",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M5.75 15L7.75 9" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M7.75 9L9.75 15" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M6.5 13L9 13" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M12.5 15V9H14.1A1.85 1.85 0 0 1 14.1 12.7H12.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "2" }, d: "M18.25 9L18.25 15" })
        ]
      }
    )
  ] });
});
export {
  IconApi
};
