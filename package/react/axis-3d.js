/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-axis-3d{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-axis-3d *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-axis-3d .x{animation:pxi-axis-3d-x 1.05s}@keyframes pxi-axis-3d-x{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:rotate(-46deg) scale(.85);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(14deg) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-3deg)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-axis-3d .y{animation:pxi-axis-3d-y 1.05s}@keyframes pxi-axis-3d-y{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:rotate(-46deg) scale(.85);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(14deg) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-3deg)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-axis-3d .z{animation:pxi-axis-3d-z 1.05s}@keyframes pxi-axis-3d-z{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1,.75);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1,1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-axis-3d .x{transform-box:view-box;transform-origin:12px 13px}.pxi-axis-3d .y{transform-box:view-box;transform-origin:12px 13px}.pxi-axis-3d .z{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAxis3d = forwardRef(function IconAxis3d2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-axis-3d", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-axis-3d ${className}` : "pxi pxi-axis-3d",
        children: /* @__PURE__ */ jsxs("g", { className: "a", children: [
          /* @__PURE__ */ jsx("path", { className: "z", d: "M12 13L12 3M9.5 5.1L11.36 3.24A0.9 0.9 0 0 1 12.64 3.24L14.5 5.1" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M12 13L3.9 18.4M6.9 19.2L4.19 18.85A0.7 0.7 0 0 1 3.6 17.98L4.3 15.3" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M12 13L20.1 18.4M17.1 19.2L19.81 18.85A0.7 0.7 0 0 0 20.4 17.98L19.7 15.3" })
        ] })
      }
    )
  ] });
});
export {
  IconAxis3d
};
