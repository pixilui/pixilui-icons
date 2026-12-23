/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-inspect{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-inspect *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inspect .c{animation:pxi-inspect-c .9s}@keyframes pxi-inspect-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translate(-4.5px,-3.6px)}38%{transform:translate(-4.5px,-3.6px) scale(.82)}46%{transform:translate(-4.5px,-3.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translate(.6px,.5px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inspect .f{animation:pxi-inspect-f .9s}@keyframes pxi-inspect-f{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.02)}82%{transform:none}}}.pxi-inspect .c{transform-box:view-box;transform-origin:11px 11px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconInspect = forwardRef(function IconInspect2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-inspect", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-inspect ${className}` : "pxi pxi-inspect",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M10.5 21L8 21A5 5 0 0 1 3 16L3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 10.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12.1 14.02A1.5 1.5 0 0 1 14.02 12.1L19.49 14.09A1.05 1.05 0 0 1 19.55 16.05L17.43 16.96A0.9 0.9 0 0 0 16.96 17.43L16.05 19.55A1.05 1.05 0 0 1 14.09 19.49Z" })
        ]
      }
    )
  ] });
});
export {
  IconInspect
};
