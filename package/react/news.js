/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-news{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-news *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-news .n{animation:pxi-news-n .9s}@keyframes pxi-news-n{0%,9%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1,.55);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1,1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-news .b{animation:pxi-news-b .9s}@keyframes pxi-news-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(1,0)}42%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.05,1.12)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-news .l{animation:pxi-news-l .82s calc(var(--i)*80ms)}@keyframes pxi-news-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,52%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}53%{opacity:1}86%{stroke-dashoffset:0;opacity:1}}}.pxi-news [pathLength]{stroke-dasharray:1}.pxi-news .n{transform-box:view-box;transform-origin:12px 3.5px}.pxi-news .b{transform-box:view-box;transform-origin:9.75px 7px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNews = forwardRef(function IconNews2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-news", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-news ${className}` : "pxi pxi-news",
        children: [
          /* @__PURE__ */ jsx("g", { className: "n", children: /* @__PURE__ */ jsx("path", { d: "M17 8H19.25A2.25 2.25 0 0 1 21.5 10.25V18A2.5 2.5 0 0 1 19 20.5H6A3.5 3.5 0 0 1 2.5 17V6.5A3 3 0 0 1 5.5 3.5H14A3 3 0 0 1 17 6.5V18.25A2.25 2.25 0 0 0 19.25 20.5" }) }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6 8.4A1.4 1.4 0 0 1 7.4 7L12.1 7A1.4 1.4 0 0 1 13.5 8.4L13.5 10.1A1.4 1.4 0 0 1 12.1 11.5L7.4 11.5A1.4 1.4 0 0 1 6 10.1Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M6 14.5H13.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M6 17.25H10.5" })
        ]
      }
    )
  ] });
});
export {
  IconNews
};
