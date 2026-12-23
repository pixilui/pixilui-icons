/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-unfold{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-unfold *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-unfold .a{animation:pxi-unfold-a .75s}@keyframes pxi-unfold-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(2.8px) scale(1.06,.7)}34%{transform:translateY(2.8px) scale(1.06,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1.7px) scale(.97,1.08)}80%{transform:translateY(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-unfold .b{animation:pxi-unfold-b .75s}@keyframes pxi-unfold-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(-2.8px) scale(1.06,.7)}34%{transform:translateY(-2.8px) scale(1.06,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(1.7px) scale(.97,1.08)}80%{transform:translateY(-.2px)}}}.pxi-unfold .a{transform-box:view-box;transform-origin:12px 8.25px}.pxi-unfold .b{transform-box:view-box;transform-origin:12px 15.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUnfold = forwardRef(function IconUnfold2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-unfold", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-unfold ${className}` : "pxi pxi-unfold",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.75 8.25L11.15 3.85A1.2 1.2 0 0 1 12.85 3.85L17.25 8.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.75 15.75L11.15 20.15A1.2 1.2 0 0 0 12.85 20.15L17.25 15.75" })
        ]
      }
    )
  ] });
});
export {
  IconUnfold
};
