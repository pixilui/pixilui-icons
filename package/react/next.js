/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-next{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-next *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-next .t{animation:pxi-next-t .75s}@keyframes pxi-next-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(2.6px) scale(.94,1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-0.7px)}82%{transform:translateX(0.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-next .l{animation:pxi-next-l .75s}@keyframes pxi-next-l{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(1.7px) rotate(5deg)}68%{transform:translateX(-0.3px) rotate(-1.5deg)}86%{transform:none}}}.pxi-next .l{transform-box:view-box;transform-origin:19.75px 19px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNext = forwardRef(function IconNext2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-next", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-next ${className}` : "pxi pxi-next",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M3.5 8.06A2.2 2.2 0 0 1 6.9 6.22L13.19 10.33A2 2 0 0 1 13.19 13.67L6.9 17.78A2.2 2.2 0 0 1 3.5 15.94Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M19.75 5V19" })
        ]
      }
    )
  ] });
});
export {
  IconNext
};
