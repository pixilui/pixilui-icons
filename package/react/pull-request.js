/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pull-request{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pull-request *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request .a{animation:pxi-pull-request-a .85s}@keyframes pxi-pull-request-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.6px) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-.6px) scale(1.08)}52%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request .l{animation:pxi-pull-request-l .85s}@keyframes pxi-pull-request-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,16%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}17%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request .h{animation:pxi-pull-request-h .85s}@keyframes pxi-pull-request-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateX(-2px);opacity:0}13%{transform:translateX(5px);opacity:0}38%{transform:translateX(4px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{opacity:1}54%{transform:translateX(-1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request .t{animation:pxi-pull-request-t .85s}@keyframes pxi-pull-request-t{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-1.3px) rotate(-2deg)}82%{transform:translateX(.3px)}}}.pxi-pull-request [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPullRequest = forwardRef(function IconPullRequest2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pull-request", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pull-request ${className}` : "pxi pxi-pull-request",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.75 8L5.75 16" }),
            /* @__PURE__ */ jsx("path", { d: "M3 5.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M3 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M18.25 16V8.75A3.5 3.5 0 0 0 14.75 5.25H11.5" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M14 2.5L11.74 4.76A0.7 0.7 0 0 0 11.74 5.74L14 8" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M15.5 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconPullRequest
};
