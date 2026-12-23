/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-newspaper{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-newspaper *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-newspaper .n{animation:pxi-newspaper-n .95s}@keyframes pxi-newspaper-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:rotate(-8deg) scale(.2,1)}28%{transform:rotate(-8deg) scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:rotate(1deg) scale(1.05,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-newspaper .l{animation:pxi-newspaper-l .64s calc(var(--i)*110ms)}@keyframes pxi-newspaper-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,36%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}37%{opacity:1}84%{stroke-dashoffset:0;opacity:1}}}.pxi-newspaper [pathLength]{stroke-dasharray:1}.pxi-newspaper .n{transform-box:view-box;transform-origin:3px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNewspaper = forwardRef(function IconNewspaper2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-newspaper", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-newspaper ${className}` : "pxi pxi-newspaper",
        children: /* @__PURE__ */ jsxs("g", { className: "n", children: [
          /* @__PURE__ */ jsx("path", { d: "M17.25 7.5V17.75A2.4 2.4 0 0 0 19.6 20.25A2.15 2.15 0 0 0 21.75 18.1V9.5A2 2 0 0 0 19.75 7.5H17.25M19.6 20.25H6A3.75 3.75 0 0 1 2.25 16.5V7A3.25 3.25 0 0 1 5.5 3.75H14A3.25 3.25 0 0 1 17.25 7V7.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M6.25 8H13.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M6.25 12H13.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "2" }, d: "M6.25 16H10.25" })
        ] })
      }
    )
  ] });
});
export {
  IconNewspaper
};
