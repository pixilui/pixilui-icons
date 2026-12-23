/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-merge-cells{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-merge-cells *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-merge-cells .a{animation:pxi-merge-cells-a .95s}@keyframes pxi-merge-cells-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-3px);opacity:0}24%{transform:translateX(-4px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{opacity:1}42%{transform:translateX(2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-.7px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-merge-cells .b{animation:pxi-merge-cells-b .95s}@keyframes pxi-merge-cells-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(3px);opacity:0}24%{transform:translateX(4px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{opacity:1}42%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(.7px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-merge-cells .w{animation:pxi-merge-cells-w .95s}@keyframes pxi-merge-cells-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1,1.3)}40%{transform:scale(1,1.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1,.4)}76%{transform:scale(1,1.06)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-merge-cells .f{animation:pxi-merge-cells-f .95s}@keyframes pxi-merge-cells-f{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(.94,1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.02,.99)}84%{transform:none}}}.pxi-merge-cells .w{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMergeCells = forwardRef(function IconMergeCells2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-merge-cells", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-merge-cells ${className}` : "pxi pxi-merge-cells",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 8.5A4.5 4.5 0 0 1 7 4L17 4A4.5 4.5 0 0 1 21.5 8.5L21.5 15.5A4.5 4.5 0 0 1 17 20L7 20A4.5 4.5 0 0 1 2.5 15.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M12 4V7.25M12 16.75V20" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5.5 12H9.5M7.75 9.75L9.65 11.65A0.5 0.5 0 0 1 9.65 12.35L7.75 14.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.5 12H14.5M16.25 9.75L14.35 11.65A0.5 0.5 0 0 0 14.35 12.35L16.25 14.25" })
        ]
      }
    )
  ] });
});
export {
  IconMergeCells
};
