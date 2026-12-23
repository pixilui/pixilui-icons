/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-edit{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-edit *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-edit .p{animation:pxi-edit-w .65s ease-in-out}@keyframes pxi-edit-w{20%{transform:translate(-2px,2px) rotate(-8deg)}45%{transform:translate(1px,-1px)}70%{transform:translate(-1px,1px) rotate(-3deg)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEdit = forwardRef(function IconEdit2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-edit", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-edit ${className}` : "pxi pxi-edit",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M11 4L7.75 4A4.75 4.75 0 0 0 3 8.75L3 16.25A4.75 4.75 0 0 0 7.75 21L15.25 21A4.75 4.75 0 0 0 20 16.25L20 13" }),
          /* @__PURE__ */ jsx("g", { className: "p", children: /* @__PURE__ */ jsx("path", { d: "M17.62 3.2A1.7 1.7 0 0 1 20.03 3.2L20.8 3.97A1.7 1.7 0 0 1 20.8 6.38L12.99 14.19A0.6 0.6 0 0 1 12.74 14.34L9.35 15.41A0.6 0.6 0 0 1 8.59 14.65L9.66 11.26A0.6 0.6 0 0 1 9.81 11.01Z" }) })
        ]
      }
    )
  ] });
});
export {
  IconEdit
};
