/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-few-shot{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-few-shot *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-few-shot .a{animation:pxi-few-shot-a .62s calc(var(--i)*90ms)}@keyframes pxi-few-shot-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateX(2.6px) scale(.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateX(-.3px) scale(1)}100%{transform:translateX(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-few-shot .l{animation:pxi-few-shot-l 1.05s}@keyframes pxi-few-shot-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1px) scale(.9,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateX(1.4px) scale(1.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-few-shot .s{animation:pxi-few-shot-s 1.05s}@keyframes pxi-few-shot-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-40deg) scale(.5)}42%{transform:rotate(-40deg) scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(98deg) scale(1.25)}86%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFewShot = forwardRef(function IconFewShot2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-few-shot", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-few-shot ${className}` : "pxi pxi-few-shot",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "0" }, d: "M2.25 3.85A1.6 1.6 0 0 1 3.85 2.25L5.65 2.25A1.6 1.6 0 0 1 7.25 3.85L7.25 5.65A1.6 1.6 0 0 1 5.65 7.25L3.85 7.25A1.6 1.6 0 0 1 2.25 5.65Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "1" }, d: "M2.25 11.1A1.6 1.6 0 0 1 3.85 9.5L5.65 9.5A1.6 1.6 0 0 1 7.25 11.1L7.25 12.9A1.6 1.6 0 0 1 5.65 14.5L3.85 14.5A1.6 1.6 0 0 1 2.25 12.9Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "2" }, d: "M2.25 18.35A1.6 1.6 0 0 1 3.85 16.75L5.65 16.75A1.6 1.6 0 0 1 7.25 18.35L7.25 20.15A1.6 1.6 0 0 1 5.65 21.75L3.85 21.75A1.6 1.6 0 0 1 2.25 20.15Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M10 4.75C13 4.75 12.5 8.5 14.25 9.75M10 12H13M10 19.25C13 19.25 12.5 15.5 14.25 14.25" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18.25 8.1Q19.19 11.06 22.15 12Q19.19 12.94 18.25 15.9Q17.31 12.94 14.35 12Q17.31 11.06 18.25 8.1Z" })
        ]
      }
    )
  ] });
});
export {
  IconFewShot
};
