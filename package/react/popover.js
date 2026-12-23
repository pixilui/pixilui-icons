/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-popover{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-popover *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-popover .p{animation:pxi-popover-p 1s}@keyframes pxi-popover-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(1.4px) scale(.2);opacity:0}32%{transform:translateY(1.4px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}60%{transform:translateY(-.6px) scale(1.05)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-popover .l{animation:pxi-popover-l 1s}@keyframes pxi-popover-l{0%{}16%{transform:scale(.1,1)}48%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.12,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-popover .b{animation:pxi-popover-b 1s}@keyframes pxi-popover-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(.94,.7)}24%{transform:translateY(1px) scale(.94,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-.6px) scale(1.03,1.08)}64%{transform:none}}}.pxi-popover .p{transform-box:view-box;transform-origin:12px 15px}.pxi-popover .l{transform-box:view-box;transform-origin:7px 7.12px}.pxi-popover .b{transform-box:view-box;transform-origin:12px 22px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPopover = forwardRef(function IconPopover2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-popover", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-popover ${className}` : "pxi pxi-popover",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "p", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.75 6A3.75 3.75 0 0 1 6.5 2.25L17.5 2.25A3.75 3.75 0 0 1 21.25 6L21.25 8.47A3.52 3.52 0 0 1 17.73 12L14.41 12A0.5 0.5 0 0 0 14.05 12.15L12.35 13.85A0.5 0.5 0 0 1 11.65 13.85L9.95 12.15A0.5 0.5 0 0 0 9.59 12L6.28 12A3.52 3.52 0 0 1 2.75 8.47Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M7 7.12H13.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7 19.55A2.3 2.3 0 0 1 9.3 17.25L14.7 17.25A2.3 2.3 0 0 1 17 19.55L17 19.7A2.3 2.3 0 0 1 14.7 22L9.3 22A2.3 2.3 0 0 1 7 19.7Z" })
        ]
      }
    )
  ] });
});
export {
  IconPopover
};
