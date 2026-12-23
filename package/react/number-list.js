/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-number-list{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-number-list *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-number-list .n{animation:pxi-number-list-n .68s calc(var(--i)*120ms)}@keyframes pxi-number-list-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(-3.5px) scale(1,.4);opacity:0}23%{transform:translateY(4px) scale(1,.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}62%{transform:translateY(-.6px) scale(1,1.05)}82%{transform:translateY(.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-number-list .l{animation:pxi-number-list-l .68s calc(var(--i)*120ms)}@keyframes pxi-number-list-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,38%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}39%{opacity:1}80%{stroke-dashoffset:0;opacity:1}}}.pxi-number-list [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNumberList = forwardRef(function IconNumberList2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-number-list", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-number-list ${className}` : "pxi pxi-number-list",
        children: [
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "0" }, d: "M3.25 4.5L5 3.25V9" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M10.5 6.25H20.75" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "1" }, d: "M3 15.9A1.75 1.75 0 0 1 6.4 16.4C6.4 17.7 4.6 18.7 3.1 20.5H6.6" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M10.5 17.75H20.75" })
        ]
      }
    )
  ] });
});
export {
  IconNumberList
};
