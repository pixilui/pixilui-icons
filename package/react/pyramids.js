/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pyramids{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pyramids *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pyramids .a{animation:pxi-pyramids-a 1.05s}@keyframes pxi-pyramids-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.02,.42)}30%{transform:scale(1.02,.42);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(.98,1.1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pyramids .b{animation:pxi-pyramids-b 1.05s}@keyframes pxi-pyramids-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.02,.42)}38%{transform:scale(1.02,.42);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(.98,1.12)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pyramids .s{animation:pxi-pyramids-s 1.05s}@keyframes pxi-pyramids-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-2px,4.6px)}32%{transform:translate(-2px,4.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translate(.3px,-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-pyramids .a{transform-box:view-box;transform-origin:9.25px 20px}.pxi-pyramids .b{transform-box:view-box;transform-origin:17px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPyramids = forwardRef(function IconPyramids2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pyramids", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pyramids ${className}` : "pxi pxi-pyramids",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.65 20A1.1 1.1 0 0 1 2.7 18.35L8.12 8.95A1.3 1.3 0 0 1 10.38 8.95L15.8 18.35A1.1 1.1 0 0 1 14.85 20ZM9.25 7.4L12 20" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14 14.5L15.32 12.38A1.1 1.1 0 0 1 17.19 12.38L20.93 18.31A1.1 1.1 0 0 1 20 20L16.75 20" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M16.5 5.4a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconPyramids
};
