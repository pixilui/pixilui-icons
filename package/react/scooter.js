/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-scooter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-scooter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scooter .b{animation:pxi-scooter-b 1s}@keyframes pxi-scooter-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1.6px) skewX(5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(3px) skewX(-10deg)}44%{transform:translateX(3px) skewX(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateX(-1px) skewX(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateX(.2px) skewX(-1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scooter .l{animation:pxi-scooter-l .66s calc(var(--i)*90ms)}@keyframes pxi-scooter-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-3px) scale(.3,1);opacity:0}19%,28%{transform:translateX(5px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}70%{transform:translateX(-1px) scale(1.25,1)}100%{transform:translateX(0) scale(1)}}}.pxi-scooter .b{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconScooter = forwardRef(function IconScooter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-scooter", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-scooter ${className}` : "pxi pxi-scooter",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M13.75 4H16.5L18.75 15.4M5.75 17.75H13.25C13.5 15.4 15.5 13.75 18.2 13.75" }),
            /* @__PURE__ */ jsx("path", { d: "M3 17.75a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M16.25 17.75a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M2.25 9H7" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M4.5 12.5H8.5" })
        ]
      }
    )
  ] });
});
export {
  IconScooter
};
