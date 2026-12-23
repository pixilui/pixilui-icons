/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-comment-alert{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-comment-alert *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-alert .e{animation:pxi-comment-alert-e .95s}@keyframes pxi-comment-alert-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateY(1.6px) scale(1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(1.6px) scale(1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-alert .b{animation:pxi-comment-alert-b .95s}@keyframes pxi-comment-alert-b{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(1.4px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-.6px)}46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(1.4px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.4px)}86%{transform:none}}}.pxi-comment-alert .b{transform-box:view-box;transform-origin:12px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCommentAlert = forwardRef(function IconCommentAlert2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-comment-alert", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-comment-alert ${className}` : "pxi pxi-comment-alert",
        children: [
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }) }),
          /* @__PURE__ */ jsxs("g", { className: "e", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 6.75V11" }),
            /* @__PURE__ */ jsx("path", { d: "M11.7 14.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 14.4L12.01 14.4" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconCommentAlert
};
