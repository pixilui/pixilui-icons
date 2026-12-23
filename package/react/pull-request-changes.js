/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pull-request-changes{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pull-request-changes *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-changes .p{animation:pxi-pull-request-changes-p 1.05s}@keyframes pxi-pull-request-changes-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-2px);opacity:0}22%{transform:translateY(-3px) rotate(-90deg);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{opacity:1}50%{transform:translateY(.6px) rotate(8deg) scale(1.12)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-changes .m{animation:pxi-pull-request-changes-m 1.05s}@keyframes pxi-pull-request-changes-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(3px);opacity:0}36%{transform:translateX(5px) scale(.3,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}62%{transform:translateX(-.6px) scale(1.15,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-changes .n{animation:pxi-pull-request-changes-n 1.05s}@keyframes pxi-pull-request-changes-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1.2px) scale(.85)}50%{transform:translateY(1.2px) scale(.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.6px) scale(1.1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-changes .l{animation:pxi-pull-request-changes-l 1.05s}@keyframes pxi-pull-request-changes-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-.8px)}36%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPullRequestChanges = forwardRef(function IconPullRequestChanges2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pull-request-changes", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pull-request-changes ${className}` : "pxi pxi-pull-request-changes",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6 7.5L6 16.5M3.5 5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0ZM3.5 19a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M18 2.65L18 7.85M15.4 5.25L20.6 5.25" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M15.4 11.5L20.6 11.5" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M15.5 19a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconPullRequestChanges
};
