/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-comment-heart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-comment-heart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-heart .h{animation:pxi-comment-heart-h .95s}@keyframes pxi-comment-heart-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(.65);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.45)}38%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.28)}72%{transform:scale(.96)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-heart .b{animation:pxi-comment-heart-b .95s}@keyframes pxi-comment-heart-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:rotate(-3deg) scale(1.08)}38%{transform:scale(.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(2deg) scale(1.05)}74%{transform:none}}}.pxi-comment-heart .b{transform-box:view-box;transform-origin:4.5px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCommentHeart = forwardRef(function IconCommentHeart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-comment-heart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-comment-heart ${className}` : "pxi pxi-comment-heart",
        children: [
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }) }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 14.08C11.41 14.08 8.3 12.01 8.3 9.94C8.3 8.68 9.19 7.87 10.15 7.87C10.96 7.87 11.63 8.31 12 9.05C12.37 8.31 13.04 7.87 13.85 7.87C14.81 7.87 15.7 8.68 15.7 9.94C15.7 12.01 12.59 14.08 12 14.08Z" })
        ]
      }
    )
  ] });
});
export {
  IconCommentHeart
};
