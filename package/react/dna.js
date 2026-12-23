/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dna{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dna *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dna .a{animation:pxi-dna-a 1.15s}@keyframes pxi-dna-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.08,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(.9,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dna .b{animation:pxi-dna-b 1.15s}@keyframes pxi-dna-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.08,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(.9,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dna .r{animation:pxi-dna-r 1.15s}@keyframes pxi-dna-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}43%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.08,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(.9,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-dna .a{transform-box:view-box;transform-origin:12px 12px}.pxi-dna .b{transform-box:view-box;transform-origin:12px 12px}.pxi-dna .r{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDna = forwardRef(function IconDna2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dna", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-dna ${className}` : "pxi pxi-dna",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7 2.25C7 8.5 17 9 17 15.25C17 18 15.5 20 13.9 21.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17 2.25C17 8.5 7 9 7 15.25C7 18 8.5 20 10.1 21.75" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M7.6 4.75H16.4M8.25 18.75H15.75M8 13.25H16" })
        ]
      }
    )
  ] });
});
export {
  IconDna
};
