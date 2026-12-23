/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-vitest{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-vitest *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-vitest .w{animation:pxi-brand-vitest-w .95s}@keyframes pxi-brand-vitest-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-1px) rotate(16deg)}30%{transform:translateY(-1px) rotate(16deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(3deg)}86%{transform:none}}}.pxi-brand-vitest .w{transform-box:view-box;transform-origin:9px 20px}.pxi-brand-vitest path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-vitest path{fill:#00FF74}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandVitest = forwardRef(function IconBrandVitest2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-vitest", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-brand-vitest ${className}` : "pxi pxi-brand-vitest",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M11.62 21.42A.51 .51 0 0 1 10.88 21.58L2.21 15.28A.51 .51 0 0 1 2 14.87V7.27C2 6.85 2.47 6.61 2.81 6.86L8.11 10.71C8.61 11.07 9.3 10.92 9.61 10.38L13.99 2.58A.52 .52 0 0 1 14.44 2.32H21.49A.51 .51 0 0 1 21.93 3.08Z" })
      }
    )
  ] });
});
export {
  IconBrandVitest
};
