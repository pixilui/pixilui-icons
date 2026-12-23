/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-terraform{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-terraform *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-terraform .a{animation:pxi-brand-terraform-a 1.05s}@keyframes pxi-brand-terraform-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-1.8px,-1px)}34%{transform:translate(-1.8px,-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translate(.5px,.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-terraform .b{animation:pxi-brand-terraform-b 1.05s}@keyframes pxi-brand-terraform-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(1.8px,-1px)}38%{transform:translate(1.8px,-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translate(-.5px,.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-terraform .c{animation:pxi-brand-terraform-c 1.05s}@keyframes pxi-brand-terraform-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(2px)}42%{transform:translateY(2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(-.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}}.pxi-brand-terraform path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-terraform path{fill:#844FBA}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandTerraform = forwardRef(function IconBrandTerraform2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-terraform", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-terraform ${className}` : "pxi pxi-brand-terraform",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M9.27 5.53V11.84L14.73 14.99V8.68Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.2 2V8.31L8.67 11.47V5.16Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M20.8 5.52L15.33 8.68V14.99L20.8 11.84Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.27 12.53V18.84L14.73 22V15.69Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandTerraform
};
