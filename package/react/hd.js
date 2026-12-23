/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hd{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hd *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hd .h{animation:pxi-hd-h .9s}@keyframes pxi-hd-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1.16);opacity:.3}32%{transform:scale(1.16);opacity:.3;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:scale(.85);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.05)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hd .d{animation:pxi-hd-d .9s}@keyframes pxi-hd-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1.16);opacity:.3}38%{transform:scale(1.16);opacity:.3;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:scale(.85);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.05)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hd .f{animation:pxi-hd-f .9s}@keyframes pxi-hd-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.04)}34%{transform:scale(1.04);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.01)}84%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHd = forwardRef(function IconHd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hd", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hd ${className}` : "pxi pxi-hd",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 9A4.25 4.25 0 0 1 6.5 4.75L17.5 4.75A4.25 4.25 0 0 1 21.75 9L21.75 15A4.25 4.25 0 0 1 17.5 19.25L6.5 19.25A4.25 4.25 0 0 1 2.25 15Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.5 9V15M10.25 9V15M6.5 12H10.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M13.5 9H14.75A3 3 0 0 1 14.75 15H13.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconHd
};
