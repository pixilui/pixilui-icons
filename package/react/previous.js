/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-previous{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-previous *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-previous .t{animation:pxi-previous-t .75s}@keyframes pxi-previous-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(-2.6px) scale(.94,1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(0.7px)}82%{transform:translateX(-0.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-previous .l{animation:pxi-previous-l .75s}@keyframes pxi-previous-l{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(-1.7px) rotate(-5deg)}68%{transform:translateX(0.3px) rotate(1.5deg)}86%{transform:none}}}.pxi-previous .l{transform-box:view-box;transform-origin:4.25px 19px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPrevious = forwardRef(function IconPrevious2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-previous", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-previous ${className}` : "pxi pxi-previous",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M20.5 8.06A2.2 2.2 0 0 0 17.1 6.22L10.81 10.33A2 2 0 0 0 10.81 13.67L17.1 17.78A2.2 2.2 0 0 0 20.5 15.94Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M4.25 5V19" })
        ]
      }
    )
  ] });
});
export {
  IconPrevious
};
