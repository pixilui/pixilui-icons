/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mind-map{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mind-map *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mind-map .c{animation:pxi-mind-map-c 1s}@keyframes pxi-mind-map-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.75)}24%{transform:scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1.12)}64%{transform:scale(.98)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mind-map .k{animation:pxi-mind-map-k 1s}@keyframes pxi-mind-map-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}29%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mind-map .n{animation:pxi-mind-map-n .76s calc(var(--i)*60ms)}@keyframes pxi-mind-map-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(0)}46%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.18)}100%{transform:scale(1)}}}.pxi-mind-map [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMindMap = forwardRef(function IconMindMap2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mind-map", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mind-map ${className}` : "pxi pxi-mind-map",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7.25 12A3.25 3.25 0 0 1 10.5 8.75L13.5 8.75A3.25 3.25 0 0 1 16.75 12L16.75 12A3.25 3.25 0 0 1 13.5 15.25L10.5 15.25A3.25 3.25 0 0 1 7.25 12Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M7.6 10.25C5.5 9.75 5.5 7.5 4.9 6.5" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M7.6 13.75C5.5 14.25 5.5 16.5 4.9 17.5" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M16.4 10.25C18.5 9.75 18.5 7.5 19.1 6.5" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M16.4 13.75C18.5 14.25 18.5 16.5 19.1 17.5" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "0" }, d: "M2.5 4.9a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "1" }, d: "M18 4.9a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "2" }, d: "M18 19.1a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "3" }, d: "M2.5 19.1a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconMindMap
};
