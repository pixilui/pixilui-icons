/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-flutter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-flutter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-flutter .a{animation:pxi-brand-flutter-a 1s}@keyframes pxi-brand-flutter-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(1.8px,-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translate(-.8px,.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-flutter .b{animation:pxi-brand-flutter-b 1s}@keyframes pxi-brand-flutter-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(1.8px,1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translate(-.8px,-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}}.pxi-brand-flutter path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-flutter path{fill:#02569B}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandFlutter = forwardRef(function IconBrandFlutter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-flutter", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-flutter ${className}` : "pxi pxi-brand-flutter",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M13.93 2L3.92 12L7 15.08L20.07 2.01H13.94Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13.94 11.23L8.55 16.61L13.94 22H20.08L14.7 16.61L20.08 11.23H13.94Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandFlutter
};
