/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-package{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-package *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package .b{animation:pxi-package-b .75s}@keyframes pxi-package-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-2.4px) scale(.97,1.04);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:scale(1.05,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(.99,1.015)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-package .l{animation:pxi-package-l .75s}@keyframes pxi-package-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-5.4px) rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translateY(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(-.35px)}}}.pxi-package .b{transform-box:view-box;transform-origin:12px 21.75px}.pxi-package .l{transform-box:view-box;transform-origin:12px 7.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPackage = forwardRef(function IconPackage2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-package", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-package ${className}` : "pxi pxi-package",
        children: [
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M3.25 7.9L3.25 15.6A2.2 2.2 0 0 0 4.38 17.53L11.03 21.21A2 2 0 0 0 12.97 21.21L19.62 17.53A2.2 2.2 0 0 0 20.75 15.6L20.75 7.9M12 12.6V21.5M15.75 15.9L17.75 14.8" }) }),
          /* @__PURE__ */ jsx("g", { className: "l", children: /* @__PURE__ */ jsx("path", { d: "M11.02 2.95A2 2 0 0 1 12.98 2.95L19.04 6.35A1.2 1.2 0 0 1 19.04 8.45L12.98 11.85A2 2 0 0 1 11.02 11.85L4.96 8.45A1.2 1.2 0 0 1 4.96 6.35ZM7.6 4.9L16.4 9.9" }) })
        ]
      }
    )
  ] });
});
export {
  IconPackage
};
