/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-expand-horizontal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-expand-horizontal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-expand-horizontal .a{animation:pxi-expand-horizontal-a .85s}@keyframes pxi-expand-horizontal-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(-4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(-0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-expand-horizontal .b{animation:pxi-expand-horizontal-b .85s}@keyframes pxi-expand-horizontal-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-expand-horizontal .l{animation:pxi-expand-horizontal-l .85s}@keyframes pxi-expand-horizontal-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1,0.6)}32%{transform:scale(1,0.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconExpandHorizontal = forwardRef(function IconExpandHorizontal2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-expand-horizontal", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-expand-horizontal ${className}` : "pxi pxi-expand-horizontal",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 4.5L12 19.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.25 12L3.25 12M6.75 8L3.46 11.29A1 1 0 0 0 3.46 12.71L6.75 16" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.75 12L20.75 12M17.25 8L20.54 11.29A1 1 0 0 1 20.54 12.71L17.25 16" })
        ]
      }
    )
  ] });
});
export {
  IconExpandHorizontal
};
