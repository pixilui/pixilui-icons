/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-text-wrap{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-wrap *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-wrap .l{animation:pxi-text-wrap-l .95s}@keyframes pxi-text-wrap-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}58%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-wrap .h{animation:pxi-text-wrap-h .95s}@keyframes pxi-text-wrap-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(-5px);opacity:0}15%,46%{transform:translateX(8px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translateX(-1.8px) scale(1.08)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-wrap .e{animation:pxi-text-wrap-e .95s}@keyframes pxi-text-wrap-e{0%,58%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(-1.2px) scale(.6,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-wrap .t{animation:pxi-text-wrap-t .95s}@keyframes pxi-text-wrap-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.02,1)}74%{transform:none}}}.pxi-text-wrap [pathLength]{stroke-dasharray:1}.pxi-text-wrap .e{transform-box:view-box;transform-origin:3px 19px}.pxi-text-wrap .t{transform-box:view-box;transform-origin:3px 5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTextWrap = forwardRef(function IconTextWrap2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-text-wrap", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-text-wrap ${className}` : "pxi pxi-text-wrap",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M3 5L21 5" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M3 12H17.5A3.5 3.5 0 0 1 17.5 19H13" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M15.25 16.25L12.92 18.58A0.6 0.6 0 0 0 12.92 19.42L15.25 21.75" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M3 19L8 19" })
        ]
      }
    )
  ] });
});
export {
  IconTextWrap
};
