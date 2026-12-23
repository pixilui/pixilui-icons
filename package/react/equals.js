/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-equals{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-equals *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equals .a{animation:pxi-equals-a .9s}@keyframes pxi-equals-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(6px) rotate(180deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(-.8px) rotate(180deg) scale(1.08,1)}88%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equals .b{animation:pxi-equals-b .9s}@keyframes pxi-equals-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(-6px) rotate(180deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(.8px) rotate(180deg) scale(1.08,1)}88%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEquals = forwardRef(function IconEquals2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-equals", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-equals ${className}` : "pxi pxi-equals",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.5 9H19.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4.5 15H19.5" })
        ]
      }
    )
  ] });
});
export {
  IconEquals
};
