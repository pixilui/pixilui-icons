/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-swap{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-swap *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swap .a{animation:pxi-swap-a .8s}@keyframes pxi-swap-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1.2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-8px);opacity:0}39%{transform:translateY(9px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}68%{transform:translateY(-1px)}86%{transform:translateY(.15px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swap .b{animation:pxi-swap-b .8s}@keyframes pxi-swap-b{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-1.2px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(8px);opacity:0}45%{transform:translateY(-9px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}74%{transform:translateY(1px)}90%{transform:translateY(-.15px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSwap = forwardRef(function IconSwap2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-swap", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-swap ${className}` : "pxi pxi-swap",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7.5 20L7.5 4M3.5 7.75L6.79 4.46A1 1 0 0 1 8.21 4.46L11.5 7.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16.5 4L16.5 20M12.5 16.25L15.79 19.54A1 1 0 0 0 17.21 19.54L20.5 16.25" })
        ]
      }
    )
  ] });
});
export {
  IconSwap
};
