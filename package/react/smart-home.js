/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-smart-home{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-smart-home *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-home .h{animation:pxi-smart-home-h 1s}@keyframes pxi-smart-home-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.05,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-1.2px) scale(.97,1.04);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:scale(1.04,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-home .a{animation:pxi-smart-home-a .56s calc(var(--i)*110ms)}@keyframes pxi-smart-home-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(3px) scale(.2);opacity:0}28%{transform:translateY(4px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}70%{transform:translateY(-.4px) scale(1.25)}100%{transform:translateY(0) scale(1)}}}.pxi-smart-home .h{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSmartHome = forwardRef(function IconSmartHome2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-smart-home", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-smart-home ${className}` : "pxi pxi-smart-home",
        children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M3.25 10.54A2 2 0 0 1 3.98 9L10.35 3.76A2.6 2.6 0 0 1 13.65 3.76L20.02 9A2 2 0 0 1 20.75 10.54L20.75 17A4.25 4.25 0 0 1 16.5 21.25L7.5 21.25A4.25 4.25 0 0 1 3.25 17Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "0" }, d: "M11.7 17.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 17.25L12.01 17.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "1" }, d: "M9.75 14.4A3.4 3.4 0 0 1 14.25 14.4" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "2" }, d: "M7.6 11.5A6.6 6.6 0 0 1 16.4 11.5" })
        ]
      }
    )
  ] });
});
export {
  IconSmartHome
};
