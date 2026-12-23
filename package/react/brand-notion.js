/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-notion{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-notion *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-notion .b{animation:pxi-brand-notion-b 1.05s}@keyframes pxi-brand-notion-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-1deg)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-notion .n{animation:pxi-brand-notion-n 1.05s}@keyframes pxi-brand-notion-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1px) scale(1.04,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-1.7px) rotate(-7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(.5px) scale(1.04,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}}.pxi-brand-notion .b{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-notion .n{transform-box:view-box;transform-origin:13.4px 18.7px}.pxi-brand-notion path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandNotion = forwardRef(function IconBrandNotion2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-notion", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-notion ${className}` : "pxi pxi-brand-notion",
        children: [
          /* @__PURE__ */ jsx("path", { className: "n", d: "M18.32 8.69C18.4 9.04 18.32 9.39 17.97 9.43L17.39 9.55V18.1C16.88 18.38 16.42 18.53 16.03 18.53C15.4 18.53 15.25 18.34 14.78 17.75L10.97 11.77V17.56L12.18 17.83S12.18 18.53 11.2 18.53L8.52 18.69C8.44 18.53 8.52 18.14 8.79 18.07L9.49 17.87V10.21L8.52 10.13C8.44 9.78 8.63 9.28 9.18 9.24L12.06 9.04L16.03 15.11V9.74L15.02 9.63C14.94 9.2 15.25 8.89 15.64 8.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5.72 5.51C6.34 6.01 6.57 5.97 7.74 5.9L18.75 5.23C18.99 5.23 18.79 5 18.71 4.96L16.88 3.64C16.53 3.37 16.07 3.06 15.17 3.13L4.51 3.91C4.12 3.95 4.04 4.15 4.2 4.3ZM6.38 8.07V19.66C6.38 20.28 6.69 20.52 7.39 20.48L19.49 19.78C20.19 19.74 20.27 19.31 20.27 18.8V7.29C20.27 6.79 20.08 6.52 19.65 6.56L7 7.3C6.53 7.33 6.38 7.57 6.38 8.07ZM3.61 2.86L14.71 2.05C16.07 1.93 16.42 2.01 17.27 2.63L20.81 5.12C21.4 5.54 21.59 5.66 21.59 6.13V19.78C21.59 20.63 21.28 21.14 20.19 21.21L7.31 21.99C6.49 22.03 6.1 21.92 5.68 21.37L3.07 17.99C2.6 17.37 2.41 16.9 2.41 16.35V4.22C2.41 3.52 2.72 2.94 3.61 2.86" })
        ]
      }
    )
  ] });
});
export {
  IconBrandNotion
};
