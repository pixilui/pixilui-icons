/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-comment-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-comment-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-code .b{animation:pxi-comment-code-b .9s}@keyframes pxi-comment-code-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.4,.9)}28%{transform:scale(.4,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.07,1.02)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-code .u{animation:pxi-comment-code-u .9s}@keyframes pxi-comment-code-u{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(4px) scale(.3);opacity:0}19%,34%{transform:translateX(5px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}62%{transform:translateX(-1.4px) scale(1.15)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-code .v{animation:pxi-comment-code-v .9s}@keyframes pxi-comment-code-v{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-4px) scale(.3);opacity:0}19%,34%{transform:translateX(-5px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}62%{transform:translateX(1.4px) scale(1.15)}82%{transform:none}}}.pxi-comment-code .b{transform-box:view-box;transform-origin:12px 10.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCommentCode = forwardRef(function IconCommentCode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-comment-code", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-comment-code ${className}` : "pxi pxi-comment-code",
        children: [
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }) }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M9.5 7.75L7.21 10.26A0.5 0.5 0 0 0 7.21 10.94L9.5 13.4" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M14.5 7.75L16.79 10.26A0.5 0.5 0 0 1 16.79 10.94L14.5 13.4" })
        ]
      }
    )
  ] });
});
export {
  IconCommentCode
};
