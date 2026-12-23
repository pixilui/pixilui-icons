/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-anthropic{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-anthropic *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-anthropic .s{animation:pxi-brand-anthropic-s .95s}@keyframes pxi-brand-anthropic-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(2px) rotate(7deg)}34%{transform:translateX(2px) rotate(7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-anthropic .a{animation:pxi-brand-anthropic-a .95s}@keyframes pxi-brand-anthropic-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-1.4px)}34%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}}.pxi-brand-anthropic .s{transform-box:view-box;transform-origin:22px 19px}.pxi-brand-anthropic path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandAnthropic = forwardRef(function IconBrandAnthropic2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-anthropic", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-anthropic ${className}` : "pxi pxi-brand-anthropic",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M16.42 4.95H13.36L18.94 19.05H22Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7.58 4.95L2 19.05H5.12L6.26 16.09H12.1L13.24 19.05H16.36L10.78 4.95ZM7.27 13.47L9.18 8.52L11.09 13.47Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandAnthropic
};
