/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-save-disk{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-save-disk *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-save-disk .d{animation:pxi-save-disk-d .85s}@keyframes pxi-save-disk-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-1.6px)}36%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(1px) scale(1.02,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-save-disk .s{animation:pxi-save-disk-s .85s}@keyframes pxi-save-disk-s{0%,8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateX(2.6px)}44%{transform:translateX(2.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-save-disk .l{animation:pxi-save-disk-l .85s}@keyframes pxi-save-disk-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1,.5)}48%{transform:scale(1,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1,1.1)}88%{transform:none}}}.pxi-save-disk .d{transform-box:view-box;transform-origin:12px 21px}.pxi-save-disk .l{transform-box:view-box;transform-origin:12px 20.9px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSaveDisk = forwardRef(function IconSaveDisk2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-save-disk", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-save-disk ${className}` : "pxi pxi-save-disk",
        children: /* @__PURE__ */ jsxs("g", { className: "d", children: [
          /* @__PURE__ */ jsx("path", { d: "M3 7.5A4.5 4.5 0 0 1 7.5 3L15.09 3A1.6 1.6 0 0 1 16.22 3.47L20.53 7.78A1.6 1.6 0 0 1 21 8.91L21 16.5A4.5 4.5 0 0 1 16.5 21L7.5 21A4.5 4.5 0 0 1 3 16.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8 3.25V6.25A1.5 1.5 0 0 0 9.5 7.75H13.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.5 20.9V15.25A1.75 1.75 0 0 1 9.25 13.5H14.75A1.75 1.75 0 0 1 16.5 15.25V20.9" })
        ] })
      }
    )
  ] });
});
export {
  IconSaveDisk
};
