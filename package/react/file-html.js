/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-html{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-html *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-html .a{animation:pxi-file-html-a .56s calc(var(--i)*90ms)}@keyframes pxi-file-html-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(.4px) scale(1,.45);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-4px) scale(1,1.12);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.3px) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-html .p{animation:pxi-file-html-p .9s}@keyframes pxi-file-html-p{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}}.pxi-file-html .a{transform-box:view-box;transform-origin:12px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileHtml = forwardRef(function IconFileHtml2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-html", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-html ${className}` : "pxi pxi-file-html",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M4.25 11V6.75A4.25 4.25 0 0 1 8.5 2.5H12.75A2.2 2.2 0 0 1 14.3 3.15L19.1 7.95A2.2 2.2 0 0 1 19.75 9.5V11M13.25 2.75V7A2 2 0 0 0 15.25 9H19.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "0" }, d: "M2.75 14.5V20.5M6 14.5V20.5M2.75 17.5H6" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "1" }, d: "M7.9 14.5H11.4M9.65 14.5V20.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "2" }, d: "M13.25 20.5L13.25 15.64A0.3 0.3 0 0 1 13.8 15.48L15.15 17.6A0.3 0.3 0 0 0 15.65 17.6L17 15.48A0.3 0.3 0 0 1 17.55 15.64L17.55 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "3" }, d: "M19.6 14.5V20.5H22" })
        ]
      }
    )
  ] });
});
export {
  IconFileHtml
};
