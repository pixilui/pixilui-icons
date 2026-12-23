/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-align-edge-top{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-align-edge-top *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-edge-top .a{animation:pxi-align-edge-top-a .85s}@keyframes pxi-align-edge-top-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(4.56px)}32%{transform:translateY(4.56px);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(0.2px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-edge-top .b{animation:pxi-align-edge-top-b .85s}@keyframes pxi-align-edge-top-b{0%,4%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(7.2px)}40%{transform:translateY(7.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(0.2px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-edge-top .l{animation:pxi-align-edge-top-l .85s}@keyframes pxi-align-edge-top-l{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-1.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-0.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-1.2px)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAlignEdgeTop = forwardRef(function IconAlignEdgeTop2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-align-edge-top", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-align-edge-top ${className}` : "pxi pxi-align-edge-top",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M21 3.25L3 3.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M17.1 6.75A1.9 1.9 0 0 1 19 8.65L19 18.85A1.9 1.9 0 0 1 17.1 20.75L15.65 20.75A1.9 1.9 0 0 1 13.75 18.85L13.75 8.65A1.9 1.9 0 0 1 15.65 6.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.35 6.75A1.9 1.9 0 0 1 10.25 8.65L10.25 13.35A1.9 1.9 0 0 1 8.35 15.25L6.9 15.25A1.9 1.9 0 0 1 5 13.35L5 8.65A1.9 1.9 0 0 1 6.9 6.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconAlignEdgeTop
};
