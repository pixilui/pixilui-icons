/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-esbuild{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-esbuild *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-esbuild .w{animation:pxi-brand-esbuild-w .85s}@keyframes pxi-brand-esbuild-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-1.6px) scale(1.03,.97);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateX(2px) scale(1.04,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-.4px)}80%{transform:none}}}.pxi-brand-esbuild .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-esbuild path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-esbuild path{fill:#FFCF00}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandEsbuild = forwardRef(function IconBrandEsbuild2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-esbuild", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-esbuild ${className}` : "pxi pxi-brand-esbuild",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M12 2A10 10 0 0 0 2 12A10 10 0 0 0 12 22A10 10 0 0 0 22 12A10 10 0 0 0 12 2M7.6 6.4L13.2 12L7.6 17.6L5.9 15.9L9.8 12L5.9 8.1ZM13.6 6.4L19.2 12L13.6 17.6L11.9 15.9L15.8 12L11.9 8.1Z" })
      }
    )
  ] });
});
export {
  IconBrandEsbuild
};
