/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-png{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-png *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-png .a{animation:pxi-file-png-a .56s calc(var(--i)*90ms)}@keyframes pxi-file-png-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(.4px) scale(1,.45);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-4px) scale(1,1.12);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.3px) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-png .p{animation:pxi-file-png-p .9s}@keyframes pxi-file-png-p{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}}.pxi-file-png .a{transform-box:view-box;transform-origin:12px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFilePng = forwardRef(function IconFilePng2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-png", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-png ${className}` : "pxi pxi-file-png",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M4.25 11V6.75A4.25 4.25 0 0 1 8.5 2.5H12.75A2.2 2.2 0 0 1 14.3 3.15L19.1 7.95A2.2 2.2 0 0 1 19.75 9.5V11M13.25 2.75V7A2 2 0 0 0 15.25 9H19.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "0" }, d: "M4.25 20.5V14.5H6.1A1.8 1.8 0 0 1 6.1 18.1H4.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "1" }, d: "M10.25 20.5L10.25 15.61A0.3 0.3 0 0 1 10.81 15.46L13.19 19.54A0.3 0.3 0 0 0 13.75 19.39L13.75 14.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "2" }, d: "M19.9 15.3A2.1 2.1 0 0 0 16.1 16.5V18.5A2.05 2.05 0 0 0 20.2 18.5V17.75H18.6" })
        ]
      }
    )
  ] });
});
export {
  IconFilePng
};
