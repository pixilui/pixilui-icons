/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-smart-watch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-smart-watch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-watch .m{animation:pxi-smart-watch-m .95s}@keyframes pxi-smart-watch-m{0%,8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(372deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(357deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-watch .h{animation:pxi-smart-watch-h .95s}@keyframes pxi-smart-watch-h{0%,8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(42deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:rotate(0deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-watch .f{animation:pxi-smart-watch-f .95s}@keyframes pxi-smart-watch-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1.02)}42%{transform:none}66%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.05)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-watch .u{animation:pxi-smart-watch-u .95s}@keyframes pxi-smart-watch-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(1,1.1)}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-watch .v{animation:pxi-smart-watch-v .95s}@keyframes pxi-smart-watch-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(1,1.1)}50%{transform:none}}}.pxi-smart-watch .m{transform-box:view-box;transform-origin:12px 12.25px}.pxi-smart-watch .h{transform-box:view-box;transform-origin:12px 12.25px}.pxi-smart-watch .u{transform-box:view-box;transform-origin:12px 6px}.pxi-smart-watch .v{transform-box:view-box;transform-origin:12px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSmartWatch = forwardRef(function IconSmartWatch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-smart-watch", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-smart-watch ${className}` : "pxi pxi-smart-watch",
        children: [
          /* @__PURE__ */ jsx("path", { className: "u", d: "M8.25 6L8.9 3.6A1.75 1.75 0 0 1 10.6 2.25H13.4A1.75 1.75 0 0 1 15.1 3.6L15.75 6" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M8.25 18L8.9 20.4A1.75 1.75 0 0 0 10.6 21.75H13.4A1.75 1.75 0 0 0 15.1 20.4L15.75 18" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M5 9.75A4 4 0 0 1 9 5.75L15 5.75A4 4 0 0 1 19 9.75L19 14.25A4 4 0 0 1 15 18.25L9 18.25A4 4 0 0 1 5 14.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M12 9.25V12.25" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 12.25L13.9 13.4" })
        ]
      }
    )
  ] });
});
export {
  IconSmartWatch
};
