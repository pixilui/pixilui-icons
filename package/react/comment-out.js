/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-comment-out{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-comment-out *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-out .a{animation:pxi-comment-out-a .95s}@keyframes pxi-comment-out-a{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}19%{opacity:1}36%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-out .b{animation:pxi-comment-out-b .95s}@keyframes pxi-comment-out-b{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}35%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-out .l{animation:pxi-comment-out-l .95s}@keyframes pxi-comment-out-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-9px) scale(1.6,1)}22%{transform:translateX(-9px) scale(1.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(.8px) scale(.9,1)}74%{transform:none}}}.pxi-comment-out [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCommentOut = forwardRef(function IconCommentOut2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-comment-out", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-comment-out ${className}` : "pxi pxi-comment-out",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M3 19L7.5 5" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M8.25 19L12.75 5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M15.5 12H21" })
        ]
      }
    )
  ] });
});
export {
  IconCommentOut
};
