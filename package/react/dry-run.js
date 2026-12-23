/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dry-run{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dry-run *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dry-run .t{animation:pxi-dry-run-t 1.2s}@keyframes pxi-dry-run-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1.6px) scale(.95);stroke-dashoffset:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(2px) scale(1.03);stroke-dashoffset:-10.69;animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateX(-.4px) scale(1);stroke-dashoffset:-16.03}100%{transform:translateX(0);stroke-dashoffset:-16.03}}}.pxi-dry-run .t{stroke-dasharray:2.78 2.56}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDryRun = forwardRef(function IconDryRun2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dry-run", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-dry-run ${className}` : "pxi pxi-dry-run",
        children: /* @__PURE__ */ jsx("path", { className: "t", d: "M5.25 7.55A2.6 2.6 0 0 1 9.17 5.31L16.71 9.76A2.6 2.6 0 0 1 16.71 14.24L9.17 18.69A2.6 2.6 0 0 1 5.25 16.45Z" })
      }
    )
  ] });
});
export {
  IconDryRun
};
