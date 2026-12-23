/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-shrink-vertical{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shrink-vertical *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shrink-vertical .a{animation:pxi-shrink-vertical-a .85s}@keyframes pxi-shrink-vertical-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shrink-vertical .b{animation:pxi-shrink-vertical-b .85s}@keyframes pxi-shrink-vertical-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(-4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(-0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shrink-vertical .l{animation:pxi-shrink-vertical-l .85s}@keyframes pxi-shrink-vertical-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.12,1)}32%{transform:scale(1.12,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(0.5,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconShrinkVertical = forwardRef(function IconShrinkVertical2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-shrink-vertical", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-shrink-vertical ${className}` : "pxi pxi-shrink-vertical",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M19.5 12L4.5 12" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 2.5L12 8.25M16 4.75L12.71 8.04A1 1 0 0 1 11.29 8.04L8 4.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 21.5L12 15.75M16 19.25L12.71 15.96A1 1 0 0 0 11.29 15.96L8 19.25" })
        ]
      }
    )
  ] });
});
export {
  IconShrinkVertical
};
