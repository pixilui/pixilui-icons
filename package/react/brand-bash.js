/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-bash{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-bash *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-bash .w{animation:pxi-brand-bash-w 1s}@keyframes pxi-brand-bash-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1px) scale(1.03,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-2px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.8px) scale(1.04,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.3px) rotate(2deg)}88%{transform:none}}}.pxi-brand-bash .w{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-bash path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-bash path{fill:#4EAA25}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandBash = forwardRef(function IconBrandBash2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-bash", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-bash ${className}` : "pxi pxi-brand-bash",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M19.53 6.08L13.22 2.33A2.38 2.38 0 0 0 10.78 2.34L4.47 6.08A2.52 2.52 0 0 0 3.25 8.25V15.75C3.25 16.64 3.71 17.47 4.47 17.92L10.78 21.66A2.38 2.38 0 0 0 13.22 21.66L19.53 17.92A2.52 2.52 0 0 0 20.75 15.75V8.25A2.52 2.52 0 0 0 19.53 6.08M14.64 17.79L14.65 18.33C14.65 18.39 14.61 18.47 14.56 18.49L14.24 18.68C14.19 18.7 14.15 18.67 14.15 18.6L14.14 18.07C13.87 18.19 13.59 18.22 13.42 18.14C13.38 18.13 13.37 18.08 13.38 18.03L13.5 17.54A.2 .2 0 0 1 13.55 17.44A.17 .17 0 0 1 13.58 17.42Q13.61 17.4 13.64 17.41C13.83 17.48 14.07 17.45 14.3 17.33C14.6 17.18 14.8 16.87 14.8 16.57C14.79 16.3 14.65 16.19 14.29 16.18C13.83 16.18 13.4 16.09 13.39 15.42C13.39 14.86 13.68 14.28 14.13 13.92L14.13 13.38C14.13 13.31 14.17 13.24 14.22 13.21L14.53 13.01C14.58 12.99 14.62 13.02 14.62 13.08L14.63 13.63C14.86 13.54 15.05 13.51 15.23 13.56C15.27 13.57 15.29 13.62 15.27 13.68L15.15 14.16A.22 .22 0 0 1 15.1 14.26A.17 .17 0 0 1 15.07 14.28A.08 .08 0 0 1 15.02 14.29C14.94 14.27 14.74 14.23 14.44 14.38C14.12 14.55 14 14.83 14.01 15.03C14.01 15.28 14.14 15.36 14.57 15.36C15.16 15.37 15.41 15.63 15.42 16.21C15.42 16.79 15.11 17.41 14.64 17.79M17.95 16.88C17.95 16.93 17.95 16.98 17.9 17L16.31 17.97C16.27 18 16.23 17.98 16.23 17.93V17.52C16.23 17.46 16.26 17.44 16.3 17.41L17.88 16.47C17.92 16.45 17.95 16.47 17.95 16.52ZM19.05 7.66L13.08 11.35C12.33 11.79 11.78 12.28 11.78 13.18V20.54C11.78 21.07 12 21.42 12.33 21.52A1.92 1.92 0 0 1 12 21.56C11.65 21.56 11.31 21.46 11 21.28L4.69 17.53A2.08 2.08 0 0 1 3.69 15.75V8.25C3.69 7.52 4.07 6.83 4.69 6.47L11 2.72A1.95 1.95 0 0 1 13 2.72L19.31 6.47A2.07 2.07 0 0 1 20.28 7.91C20.07 7.46 19.6 7.34 19.05 7.66" })
      }
    )
  ] });
});
export {
  IconBrandBash
};
