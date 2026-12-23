/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-brain-boost{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brain-boost *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brain-boost .b{animation:pxi-brain-boost-b .95s}@keyframes pxi-brain-boost-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-2px) scale(.6);opacity:0}15%,26%{transform:translateY(-8px) scale(.8);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{opacity:1}40%{transform:translateY(.6px) scale(1.16);animation-timing-function:steps(1)}46%{transform:scale(.85);animation-timing-function:steps(1)}52%{transform:scale(1.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brain-boost .h{animation:pxi-brain-boost-h .95s}@keyframes pxi-brain-boost-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1px) scale(1.03,.95)}36%{transform:translateY(1px) scale(1.03,.95);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(-1.8px) rotate(-6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-2deg)}88%{transform:none}}}.pxi-brain-boost .b{transform-box:view-box;transform-origin:10.9px 10.5px}.pxi-brain-boost .h{transform-box:view-box;transform-origin:11px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrainBoost = forwardRef(function IconBrainBoost2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brain-boost", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brain-boost ${className}` : "pxi pxi-brain-boost",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M8.25 21.5V18.4C5.2 17 3 14 3 10.5A8 8 0 0 1 11 2.5C15.3 2.5 18.7 5.7 19 9.9L20.75 13A.95 .95 0 0 1 19.95 14.4H18.75V16A2.75 2.75 0 0 1 16 18.75H14.5V21.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M11.54 7.36A0.5 0.5 0 0 0 10.66 6.97L7.82 10.36A0.5 0.5 0 0 0 8.16 11.18L10.16 11.35A0.5 0.5 0 0 1 10.61 11.94L10.32 13.56A0.5 0.5 0 0 0 11.2 13.97L13.99 10.63A0.5 0.5 0 0 0 13.65 9.82L11.73 9.65A0.5 0.5 0 0 1 11.28 9.07Z" })
        ] })
      }
    )
  ] });
});
export {
  IconBrainBoost
};
