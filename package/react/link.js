/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-link{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-link *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-link .a{animation:pxi-link-a .6s}@keyframes pxi-link-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translate(calc(var(--s)*-1.8px),calc(var(--s)*1.8px))}55%{transform:translate(calc(var(--s)*.6px),calc(var(--s)*-.6px));animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLink = forwardRef(function IconLink2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-link", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-link ${className}` : "pxi pxi-link",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--s": "1" }, d: "M7.05 10.23L5.11 12.18A4.75 4.75 0 0 0 11.82 18.89L13.77 16.95M9.7 14.3L14.3 9.7" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--s": "-1" }, d: "M10.23 7.05L12.18 5.11A4.75 4.75 0 0 1 18.89 11.82L16.95 13.77" })
        ]
      }
    )
  ] });
});
export {
  IconLink
};
