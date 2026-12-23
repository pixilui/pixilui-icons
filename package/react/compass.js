/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-compass{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-compass *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compass .n{animation:pxi-compass-n 1s}@keyframes pxi-compass-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-75deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(48deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}91%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compass .r{animation:pxi-compass-r 1s}@keyframes pxi-compass-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}}.pxi-compass .n{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCompass = forwardRef(function IconCompass2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-compass", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-compass ${className}` : "pxi pxi-compass",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M14.66 8.41A0.7 0.7 0 0 1 15.59 9.34L13.74 13.3A0.9 0.9 0 0 1 13.3 13.74L9.34 15.59A0.7 0.7 0 0 1 8.41 14.66L10.26 10.7A0.9 0.9 0 0 1 10.7 10.26Z" })
        ]
      }
    )
  ] });
});
export {
  IconCompass
};
