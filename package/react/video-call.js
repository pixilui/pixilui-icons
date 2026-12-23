/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-video-call{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-video-call *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-video-call .b{animation:pxi-video-call-b 1s}@keyframes pxi-video-call-b{0%{animation-timing-function:ease-in-out}6%{transform:rotate(-7deg);animation-timing-function:ease-in-out}13%{transform:rotate(7deg);animation-timing-function:ease-in-out}20%{transform:rotate(-7deg);animation-timing-function:ease-in-out}27%{transform:rotate(5deg);animation-timing-function:ease-in-out}36%{transform:none}46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.05)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-video-call .h{animation:pxi-video-call-h 1s}@keyframes pxi-video-call-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(6px) scale(.3);opacity:0}38%{transform:translateY(6px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}62%{transform:translateY(-1.4px) scale(1.12)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-video-call .s{animation:pxi-video-call-s 1s}@keyframes pxi-video-call-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(.4,0)}36%{transform:scale(.4,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.12,1.25)}82%{transform:none}}}.pxi-video-call .s{transform-box:view-box;transform-origin:9px 15.9px}.pxi-video-call .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVideoCall = forwardRef(function IconVideoCall2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-video-call", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-video-call ${className}` : "pxi pxi-video-call",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 8.75A4.25 4.25 0 0 1 6.5 4.5L11.5 4.5A4.25 4.25 0 0 1 15.75 8.75L15.75 15.25A4.25 4.25 0 0 1 11.5 19.5L6.5 19.5A4.25 4.25 0 0 1 2.25 15.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M15.75 10.74A0.6 0.6 0 0 1 16.04 10.22L19.62 8.04A1.4 1.4 0 0 1 21.75 9.24L21.75 14.76A1.4 1.4 0 0 1 19.62 15.96L16.04 13.78A0.6 0.6 0 0 1 15.75 13.26Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M7.1 9.75a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M5.6 15.9C5.6 14.4 7 13.5 9 13.5C11 13.5 12.4 14.4 12.4 15.9" })
        ]
      }
    )
  ] });
});
export {
  IconVideoCall
};
