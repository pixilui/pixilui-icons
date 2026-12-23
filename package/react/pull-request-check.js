/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pull-request-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pull-request-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-check .n{animation:pxi-pull-request-check-n 1.1s}@keyframes pxi-pull-request-check-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(1.08,.86);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-7px);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateY(.6px) scale(1.08,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-check .r{animation:pxi-pull-request-check-r 1.1s}@keyframes pxi-pull-request-check-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-3px) scale(1,.05)}44%{transform:translateY(-3px) scale(1,.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:none}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-check .k{animation:pxi-pull-request-check-k 1.1s}@keyframes pxi-pull-request-check-k{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,38%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}39%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-check .l{animation:pxi-pull-request-check-l 1.1s}@keyframes pxi-pull-request-check-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(.4px)}72%{transform:none}}}.pxi-pull-request-check [pathLength]{stroke-dasharray:1}.pxi-pull-request-check .r{transform-box:view-box;transform-origin:18px 16.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPullRequestCheck = forwardRef(function IconPullRequestCheck2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pull-request-check", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pull-request-check ${className}` : "pxi pxi-pull-request-check",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6 7.5L6 16.5M3.5 5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0ZM3.5 19a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M14.33 6.19L16.49 8.27A0.4 0.4 0 0 0 17.07 8.23L21.17 3.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M18 12V16.5" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M15.5 19a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconPullRequestCheck
};
