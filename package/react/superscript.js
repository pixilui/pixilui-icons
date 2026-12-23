/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-superscript{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-superscript *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-superscript .n{animation:pxi-superscript-n .9s}@keyframes pxi-superscript-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(-5px);opacity:0}19%,30%{transform:translate(-8px,9px) scale(1.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}62%{transform:translateY(-1.6px) scale(1.08)}82%{transform:translateY(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-superscript .x{animation:pxi-superscript-x .9s}@keyframes pxi-superscript-x{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.1,.7)}32%{transform:scale(1.1,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(.95,1.1)}74%{transform:none}}}.pxi-superscript .x{transform-box:view-box;transform-origin:7.5px 17.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSuperscript = forwardRef(function IconSuperscript2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-superscript", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-superscript ${className}` : "pxi pxi-superscript",
        children: [
          /* @__PURE__ */ jsx("path", { className: "x", d: "M3 7.5L12 17.5M12 7.5L3 17.5" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M16.25 5.4A2.25 2.25 0 0 1 20.6 6.1C20.6 7.7 18 8.9 16.2 11H20.9" })
        ]
      }
    )
  ] });
});
export {
  IconSuperscript
};
