/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-power{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-power *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-power .l{animation:pxi-power-l .85s}@keyframes pxi-power-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(3px) scale(1,.8)}28%{transform:translateY(3px) scale(1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-1px) scale(1,1.05)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-power .r{animation:pxi-power-r .85s}@keyframes pxi-power-r{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}72%{stroke-dashoffset:0;opacity:1}}}.pxi-power [pathLength]{stroke-dasharray:1}.pxi-power .l{transform-box:view-box;transform-origin:12px 11.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPower = forwardRef(function IconPower2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-power", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-power ${className}` : "pxi pxi-power",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 2.75V11.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", d: "M17.08 6.25A8.25 8.25 0 1 1 6.92 6.25" })
        ]
      }
    )
  ] });
});
export {
  IconPower
};
