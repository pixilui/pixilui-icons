/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-async{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-async *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-async .l{animation:pxi-async-l 1.2s}@keyframes pxi-async-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.12,1)}22%{transform:scale(.12,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(1.04,1)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-async .w{animation:pxi-async-w 1.2s}@keyframes pxi-async-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(400deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(354deg)}94%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-async .r{animation:pxi-async-r 1.2s}@keyframes pxi-async-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(.05,1);opacity:0}62%{transform:scale(.05,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}67%{opacity:1}84%{transform:scale(1.08,1)}97%{transform:none}}}.pxi-async .l{transform-box:view-box;transform-origin:2.25px 6px}.pxi-async .w{transform-box:view-box;transform-origin:7px 16px}.pxi-async .r{transform-box:view-box;transform-origin:14.5px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAsync = forwardRef(function IconAsync2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-async", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-async ${className}` : "pxi pxi-async",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2.25 6L20.5 6M18.9 3.4L21.22 5.72A0.4 0.4 0 0 1 21.22 6.28L18.9 8.6" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M9.12 12.32A4.25 4.25 0 1 1 3.32 13.88" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M14.5 16L20.5 16M18.9 13.4L21.22 15.72A0.4 0.4 0 0 1 21.22 16.28L18.9 18.6" })
        ]
      }
    )
  ] });
});
export {
  IconAsync
};
