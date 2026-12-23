/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pull-request-closed{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pull-request-closed *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-closed .u{animation:pxi-pull-request-closed-u .8s}@keyframes pxi-pull-request-closed-u{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}21%{opacity:1}38%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-closed .v{animation:pxi-pull-request-closed-v .8s}@keyframes pxi-pull-request-closed-v{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-closed .x{animation:pxi-pull-request-closed-x .8s}@keyframes pxi-pull-request-closed-x{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(.7px) scale(1.14)}80%{transform:scale(.98)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-closed .l{animation:pxi-pull-request-closed-l .8s}@keyframes pxi-pull-request-closed-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1,1.2)}44%{transform:scale(1,1.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1,.62)}80%{transform:scale(1,1.04)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-closed .a{animation:pxi-pull-request-closed-a .8s}@keyframes pxi-pull-request-closed-a{0%,48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.8px) scale(1.05,.9)}82%{transform:none}}}.pxi-pull-request-closed [pathLength]{stroke-dasharray:1}.pxi-pull-request-closed .l{transform-box:view-box;transform-origin:18.25px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPullRequestClosed = forwardRef(function IconPullRequestClosed2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pull-request-closed", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pull-request-closed ${className}` : "pxi pxi-pull-request-closed",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M5.75 8L5.75 16" }),
          /* @__PURE__ */ jsx("path", { d: "M3 5.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M3 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M18.25 16V11.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M15.5 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsxs("g", { className: "x", children: [
            /* @__PURE__ */ jsx("path", { className: "u", pathLength: "1", d: "M15.75 2.75L20.75 7.75" }),
            /* @__PURE__ */ jsx("path", { className: "v", pathLength: "1", d: "M20.75 2.75L15.75 7.75" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconPullRequestClosed
};
