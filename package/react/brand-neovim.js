/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-neovim{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-neovim *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-neovim .l{animation:pxi-brand-neovim-l 1.05s}@keyframes pxi-brand-neovim-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-1.4px,.6px)}36%{transform:translate(-1.4px,.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-neovim .r{animation:pxi-brand-neovim-r 1.05s}@keyframes pxi-brand-neovim-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(1.4px,-.6px)}36%{transform:translate(1.4px,-.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-neovim .m{animation:pxi-brand-neovim-m 1.05s}@keyframes pxi-brand-neovim-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(.95)}36%{transform:scale(.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.03)}78%{transform:none}}}.pxi-brand-neovim path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-neovim path{fill:#57A143}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandNeovim = forwardRef(function IconBrandNeovim2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-neovim", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-neovim ${className}` : "pxi pxi-brand-neovim",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3.84 6.13V17.47L8.38 22V10.6L4.76 5.2ZM8.01 21.11L4.21 17.32V6.28L4.7 5.78L8.01 10.71V21.11Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M20.16 17.4L19.44 18.18L15.9 12.87V2L20.13 6.24Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M8.19 2L19.02 18.53L15.99 21.56L5.16 5.07L8.19 2Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandNeovim
};
