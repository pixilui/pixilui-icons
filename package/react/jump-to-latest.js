/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-jump-to-latest{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-jump-to-latest *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-jump-to-latest .a{animation:pxi-jump-to-latest-a 1.05s}@keyframes pxi-jump-to-latest-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateY(-4px);opacity:0}25%{transform:translateY(6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}58%{transform:translateY(-.5px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-jump-to-latest .b{animation:pxi-jump-to-latest-b 1.05s}@keyframes pxi-jump-to-latest-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateY(-5.5px);opacity:0}27%{transform:translateY(6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}64%{transform:translateY(-.5px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-jump-to-latest .c{animation:pxi-jump-to-latest-c 1.05s}@keyframes pxi-jump-to-latest-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateY(-5.5px);opacity:0}29%{transform:translateY(6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}70%{transform:translateY(-.5px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-jump-to-latest .j{animation:pxi-jump-to-latest-j 1.05s}@keyframes pxi-jump-to-latest-j{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(1.4px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-jump-to-latest .d{animation:pxi-jump-to-latest-d 1.05s}@keyframes pxi-jump-to-latest-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-1.4px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(5px);opacity:0}35%{transform:translateY(-5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}68%{transform:translateY(.7px)}84%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconJumpToLatest = forwardRef(function IconJumpToLatest2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-jump-to-latest", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-jump-to-latest ${className}` : "pxi pxi-jump-to-latest",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 4H16.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 9.5H9.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3 15H7.5" }),
          /* @__PURE__ */ jsxs("g", { className: "j", children: [
            /* @__PURE__ */ jsx("path", { d: "M10.1 15.75a5.9 5.9 0 1 1 11.8 0a5.9 5.9 0 1 1 -11.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", d: "M16 12.9L16 18.2M14 16.4L15.72 18.12A0.4 0.4 0 0 0 16.28 18.12L18 16.4" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconJumpToLatest
};
