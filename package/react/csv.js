/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-csv{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-csv *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-csv .l{animation:pxi-csv-l .62s calc(var(--i)*80ms)}@keyframes pxi-csv-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateX(-4px);opacity:0}25%,34%{transform:translateX(6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}70%{transform:translateX(-.8px)}88%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-csv .t{animation:pxi-csv-t .85s}@keyframes pxi-csv-t{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(.5px)}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCsv = forwardRef(function IconCsv2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-csv", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-csv ${className}` : "pxi pxi-csv",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M4.25 10.5L4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 10.5M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M7.75 15.4A2.1 2.1 0 0 0 5.65 14.25A2.4 2.4 0 0 0 3.25 16.65V18.6A2.4 2.4 0 0 0 5.65 21A2.1 2.1 0 0 0 7.75 19.85" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M14 15.4A1.9 1.9 0 0 0 12.2 14.25C11 14.25 10.25 14.95 10.25 15.85C10.25 18 14 17.1 14 19.35C14 20.35 13.2 21 12.1 21A2 2 0 0 1 10.1 19.85" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "2" }, d: "M16.25 14.25L18.5 21L20.75 14.25" })
        ]
      }
    )
  ] });
});
export {
  IconCsv
};
