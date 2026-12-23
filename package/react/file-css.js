/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-css{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-css *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-css .a{animation:pxi-file-css-a .56s calc(var(--i)*90ms)}@keyframes pxi-file-css-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(.4px) scale(1,.45);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-4px) scale(1,1.12);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.3px) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-css .p{animation:pxi-file-css-p .9s}@keyframes pxi-file-css-p{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}}.pxi-file-css .a{transform-box:view-box;transform-origin:12px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileCss = forwardRef(function IconFileCss2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-css", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-css ${className}` : "pxi pxi-file-css",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M4.25 11V6.75A4.25 4.25 0 0 1 8.5 2.5H12.75A2.2 2.2 0 0 1 14.3 3.15L19.1 7.95A2.2 2.2 0 0 1 19.75 9.5V11M13.25 2.75V7A2 2 0 0 0 15.25 9H19.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "0" }, d: "M8.4 15.3A2.25 2.25 0 0 0 4.25 16.5V18.5A2.25 2.25 0 0 0 8.4 19.7" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "1" }, d: "M14.25 15.2C13.9 14.7 13.3 14.5 12.5 14.5C11.5 14.5 10.75 15.1 10.75 16C10.75 18 14.25 17 14.25 19C14.25 19.9 13.5 20.5 12.5 20.5C11.7 20.5 11 20.2 10.65 19.6" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "2" }, d: "M20 15.2C19.65 14.7 19.05 14.5 18.25 14.5C17.25 14.5 16.5 15.1 16.5 16C16.5 18 20 17 20 19C20 19.9 19.25 20.5 18.25 20.5C17.45 20.5 16.75 20.2 16.4 19.6" })
        ]
      }
    )
  ] });
});
export {
  IconFileCss
};
