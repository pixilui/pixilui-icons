/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-away{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-away *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-away .s{animation:pxi-away-rise .6s cubic-bezier(.23,1,.32,1) calc(var(--i)*90ms) both}@keyframes pxi-away-rise{0%{stroke-dashoffset:-1;opacity:0;transform:translateY(2px)}10%{opacity:1}}}.pxi-away .s{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAway = forwardRef(function IconAway2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-away", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-away ${className}` : "pxi pxi-away",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M18 10.75H18.75A3 3 0 0 1 18.75 16.75H17.4" }),
          /* @__PURE__ */ jsx("path", { d: "M3.75 9H16.75A1.25 1.25 0 0 1 18 10.25V14.75A6.25 6.25 0 0 1 11.75 21H8.75A6.25 6.25 0 0 1 2.5 14.75V10.25A1.25 1.25 0 0 1 3.75 9Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", style: { "--i": "0" }, d: "M6.75 2.5C7.6 3.5 5.9 4.5 6.75 5.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", style: { "--i": "1" }, d: "M10.25 2.5C11.1 3.5 9.4 4.5 10.25 5.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", style: { "--i": "2" }, d: "M13.75 2.5C14.6 3.5 12.9 4.5 13.75 5.75" })
        ]
      }
    )
  ] });
});
export {
  IconAway
};
