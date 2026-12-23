/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-letter-case{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-letter-case *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-letter-case .a{animation:pxi-letter-case-a .95s}@keyframes pxi-letter-case-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.7,.55)}38%{transform:scale(.7,.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.05,1.1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-letter-case .b{animation:pxi-letter-case-b .95s}@keyframes pxi-letter-case-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1.15,1.65)}38%{transform:scale(1.15,1.65);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(.95,.88)}80%{transform:none}}}.pxi-letter-case .a{transform-box:view-box;transform-origin:7px 18.5px}.pxi-letter-case .b{transform-box:view-box;transform-origin:17.25px 18.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLetterCase = forwardRef(function IconLetterCase2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-letter-case", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-letter-case ${className}` : "pxi pxi-letter-case",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M1.8 18.5L6.54 6.66A0.5 0.5 0 0 1 7.46 6.66L12.2 18.5M3.57 14.08H10.43" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M13.5 14.75a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M21 10.75V18.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconLetterCase
};
