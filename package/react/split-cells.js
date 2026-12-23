/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-split-cells{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-split-cells *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-split-cells .w{animation:pxi-split-cells-w .95s}@keyframes pxi-split-cells-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(5px) scale(1,.5);opacity:0}17%,24%{transform:translateY(-6px) scale(1,.5);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{opacity:1}42%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-.4px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-split-cells .a{animation:pxi-split-cells-a .95s}@keyframes pxi-split-cells-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(4px) scale(.2);opacity:0}19%,40%{transform:translateX(4px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateX(-1.6px) scale(1.1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-split-cells .b{animation:pxi-split-cells-b .95s}@keyframes pxi-split-cells-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-4px) scale(.2);opacity:0}19%,40%{transform:translateX(-4px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateX(1.6px) scale(1.1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-split-cells .f{animation:pxi-split-cells-f .95s}@keyframes pxi-split-cells-f{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.06,.96)}74%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSplitCells = forwardRef(function IconSplitCells2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-split-cells", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-split-cells ${className}` : "pxi pxi-split-cells",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 8.5A4.5 4.5 0 0 1 7 4L17 4A4.5 4.5 0 0 1 21.5 8.5L21.5 15.5A4.5 4.5 0 0 1 17 20L7 20A4.5 4.5 0 0 1 2.5 15.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M12 4V20" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.25 12H6M7.75 9.75L5.85 11.65A0.5 0.5 0 0 0 5.85 12.35L7.75 14.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.75 12H18M16.25 9.75L18.15 11.65A0.5 0.5 0 0 1 18.15 12.35L16.25 14.25" })
        ]
      }
    )
  ] });
});
export {
  IconSplitCells
};
