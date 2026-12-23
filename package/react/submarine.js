/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-submarine{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-submarine *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-submarine .s{animation:pxi-submarine-s 1.25s}@keyframes pxi-submarine-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(3px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(-1.6px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(.6px) rotate(1deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-submarine .p{animation:pxi-submarine-p 1.25s}@keyframes pxi-submarine-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(-1,.6)}44%{transform:scale(-1,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1,1.1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-submarine .r{animation:pxi-submarine-r 1.25s}@keyframes pxi-submarine-r{0%{animation-timing-function:linear}10%{transform:scale(1,.1);animation-timing-function:linear}20%{transform:scale(1);animation-timing-function:linear}30%{transform:scale(1,.1);animation-timing-function:linear}40%{transform:scale(1);animation-timing-function:linear}50%{transform:scale(1,.1);animation-timing-function:linear}60%{transform:scale(1);animation-timing-function:linear}70%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1)}}}.pxi-submarine .s{transform-box:view-box;transform-origin:10px 15px}.pxi-submarine .p{transform-box:view-box;transform-origin:10.4px 6.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSubmarine = forwardRef(function IconSubmarine2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-submarine", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-submarine ${className}` : "pxi pxi-submarine",
        children: /* @__PURE__ */ jsxs("g", { className: "s", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 15A4.75 4.75 0 0 1 7 10.25L13.75 10.25A4.75 4.75 0 0 1 18.5 15L18.5 15A4.75 4.75 0 0 1 13.75 19.75L7 19.75A4.75 4.75 0 0 1 2.25 15Z" }),
          /* @__PURE__ */ jsx("path", { d: "M7.5 10.25V8.25A1.75 1.75 0 0 1 9.25 6.5H11.5A1.75 1.75 0 0 1 13.25 8.25V10.25" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M10.4 6.5V3H13.25" }),
          /* @__PURE__ */ jsx("path", { d: "M5.9 15a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0ZM11.4 15a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M18.5 15H21" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M21.25 12.25V17.75" })
        ] })
      }
    )
  ] });
});
export {
  IconSubmarine
};
