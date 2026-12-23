/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-align-edge-bottom{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-align-edge-bottom *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-edge-bottom .a{animation:pxi-align-edge-bottom-a .85s}@keyframes pxi-align-edge-bottom-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-4.56px)}32%{transform:translateY(-4.56px);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-0.2px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-edge-bottom .b{animation:pxi-align-edge-bottom-b .85s}@keyframes pxi-align-edge-bottom-b{0%,4%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-7.2px)}40%{transform:translateY(-7.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-0.2px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-edge-bottom .l{animation:pxi-align-edge-bottom-l .85s}@keyframes pxi-align-edge-bottom-l{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(1.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(0.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(1.2px)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAlignEdgeBottom = forwardRef(function IconAlignEdgeBottom2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-align-edge-bottom", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-align-edge-bottom ${className}` : "pxi pxi-align-edge-bottom",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M21 20.75L3 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M17.1 3.25A1.9 1.9 0 0 1 19 5.15L19 15.35A1.9 1.9 0 0 1 17.1 17.25L15.65 17.25A1.9 1.9 0 0 1 13.75 15.35L13.75 5.15A1.9 1.9 0 0 1 15.65 3.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.35 8.75A1.9 1.9 0 0 1 10.25 10.65L10.25 15.35A1.9 1.9 0 0 1 8.35 17.25L6.9 17.25A1.9 1.9 0 0 1 5 15.35L5 10.65A1.9 1.9 0 0 1 6.9 8.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconAlignEdgeBottom
};
