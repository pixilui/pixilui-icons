/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pull-request-comment{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pull-request-comment *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-comment .c{animation:pxi-pull-request-comment-c 1.05s}@keyframes pxi-pull-request-comment-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.3);opacity:0}26%{transform:rotate(20deg) scale(.15);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}33%{opacity:1}56%{transform:rotate(-5deg) scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-comment .t{animation:pxi-pull-request-comment-t 1.05s}@keyframes pxi-pull-request-comment-t{0%{}16%{transform:scale(.1,1)}44%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-comment .n{animation:pxi-pull-request-comment-n 1.05s}@keyframes pxi-pull-request-comment-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.8px) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-.8px) scale(1.12)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-comment .l{animation:pxi-pull-request-comment-l 1.05s}@keyframes pxi-pull-request-comment-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:none}}}.pxi-pull-request-comment .c{transform-box:view-box;transform-origin:14.5px 13.4px}.pxi-pull-request-comment .t{transform-box:view-box;transform-origin:15px 6.63px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPullRequestComment = forwardRef(function IconPullRequestComment2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pull-request-comment", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pull-request-comment ${className}` : "pxi pxi-pull-request-comment",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6 7.5L6 16.5M3.5 5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0ZM3.5 19a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M11.5 5.1A2.6 2.6 0 0 1 14.1 2.5L19.4 2.5A2.6 2.6 0 0 1 22 5.1L22 8.38A2.37 2.37 0 0 1 19.62 10.75L17.44 10.75A0.5 0.5 0 0 0 17.11 10.88L15.13 12.62A0.6 0.6 0 0 1 14.14 12.23L14.04 11.2A0.5 0.5 0 0 0 13.54 10.75L12.75 10.75A1.25 1.25 0 0 1 11.5 9.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "t", d: "M15 6.63H18.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M15.5 19a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconPullRequestComment
};
