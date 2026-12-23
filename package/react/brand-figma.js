/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-figma{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-figma *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-figma .a{animation:pxi-brand-figma-a 1.05s}@keyframes pxi-brand-figma-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-1.3px,-.8px) rotate(-8deg)}38%{transform:translate(-1.3px,-.8px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translate(.3px,.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-figma .b{animation:pxi-brand-figma-b 1.05s}@keyframes pxi-brand-figma-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(1.3px,-.8px) rotate(8deg)}40%{transform:translate(1.3px,-.8px) rotate(8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translate(-.3px,.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-figma .c{animation:pxi-brand-figma-c 1.05s}@keyframes pxi-brand-figma-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateX(-1.7px)}42%{transform:translateX(-1.7px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateX(.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-figma .d{animation:pxi-brand-figma-d 1.05s}@keyframes pxi-brand-figma-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-1px,1.2px) rotate(8deg)}44%{transform:translate(-1px,1.2px) rotate(8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translate(.2px,-.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-figma .e{animation:pxi-brand-figma-e 1.05s}@keyframes pxi-brand-figma-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateX(2.4px)}46%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}}.pxi-brand-figma path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-figma path{fill:var(--c)}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandFigma = forwardRef(function IconBrandFigma2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-figma", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-figma ${className}` : "pxi pxi-brand-figma",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--c": "#FF7262" }, d: "M15.21 9.48H11.39V2H15.21C17.27 2 18.95 3.68 18.95 5.74S17.27 9.48 15.21 9.48M12.61 8.26H15.21C16.6 8.26 17.73 7.13 17.73 5.74S16.6 3.23 15.21 3.23H12.61Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--c": "#F24E1E" }, d: "M12.61 9.48H8.79C6.73 9.48 5.05 7.81 5.05 5.74S6.73 2 8.79 2H12.61V9.48ZM8.79 3.23C7.4 3.23 6.27 4.36 6.27 5.74S7.4 8.26 8.79 8.26H11.39V3.23Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--c": "#A259FF" }, d: "M12.61 15.74H8.79C6.73 15.74 5.05 14.06 5.05 12S6.73 8.26 8.79 8.26H12.61V15.74ZM8.79 9.48C7.4 9.48 6.27 10.61 6.27 12S7.4 14.52 8.79 14.52H11.39V9.48Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--c": "#0ACF83" }, d: "M8.81 22C6.74 22 5.05 20.32 5.05 18.26S6.73 14.52 8.79 14.52H12.61V18.22C12.61 20.3 10.91 22 8.81 22M8.79 15.74A2.52 2.52 0 0 0 6.27 18.26C6.27 19.64 7.41 20.77 8.81 20.77C10.23 20.77 11.39 19.63 11.39 18.22V15.74Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", style: { "--c": "#1ABCFE" }, d: "M15.21 15.74H15.13C13.07 15.74 11.39 14.06 11.39 12S13.07 8.26 15.13 8.26H15.21C17.27 8.26 18.95 9.94 18.95 12S17.27 15.74 15.21 15.74M15.13 9.48C13.74 9.48 12.61 10.61 12.61 12S13.74 14.52 15.13 14.52H15.21C16.6 14.52 17.73 13.39 17.73 12S16.6 9.48 15.21 9.48Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandFigma
};
