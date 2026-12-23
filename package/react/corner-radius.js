/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-corner-radius{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-corner-radius *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-corner-radius .h{animation:pxi-corner-radius-h .95s}@keyframes pxi-corner-radius-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-6px,-6px) scale(1.2)}36%{transform:translate(-6px,-6px) scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(1.6px,1.6px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-corner-radius .c{animation:pxi-corner-radius-c .95s}@keyframes pxi-corner-radius-c{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}35%{opacity:1}70%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-corner-radius .d{animation:pxi-corner-radius-d .95s}@keyframes pxi-corner-radius-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1)}100%{transform:scale(1)}}}.pxi-corner-radius [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCornerRadius = forwardRef(function IconCornerRadius2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-corner-radius", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-corner-radius ${className}` : "pxi pxi-corner-radius",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M3.5 20.5V11.5A8 8 0 0 1 11.5 3.5H20.5" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M10.25 12a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M20.2 20.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM20.5 20.5L20.51 20.5M20.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM20.5 12L20.51 12M11.7 20.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 20.5L12.01 20.5" })
        ]
      }
    )
  ] });
});
export {
  IconCornerRadius
};
