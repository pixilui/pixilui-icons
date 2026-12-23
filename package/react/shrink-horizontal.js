/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-shrink-horizontal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shrink-horizontal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shrink-horizontal .a{animation:pxi-shrink-horizontal-a .85s}@keyframes pxi-shrink-horizontal-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shrink-horizontal .b{animation:pxi-shrink-horizontal-b .85s}@keyframes pxi-shrink-horizontal-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(-4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(-0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shrink-horizontal .l{animation:pxi-shrink-horizontal-l .85s}@keyframes pxi-shrink-horizontal-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1,1.12)}32%{transform:scale(1,1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1,0.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconShrinkHorizontal = forwardRef(function IconShrinkHorizontal2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-shrink-horizontal", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-shrink-horizontal ${className}` : "pxi pxi-shrink-horizontal",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 4.5L12 19.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.5 12L8.25 12M4.75 8L8.04 11.29A1 1 0 0 1 8.04 12.71L4.75 16" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M21.5 12L15.75 12M19.25 8L15.96 11.29A1 1 0 0 0 15.96 12.71L19.25 16" })
        ]
      }
    )
  ] });
});
export {
  IconShrinkHorizontal
};
