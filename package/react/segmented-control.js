/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-segmented-control{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-segmented-control *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-segmented-control .k{animation:pxi-segmented-control-k 1.15s}@keyframes pxi-segmented-control-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(4px) scale(1.2,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateX(8px)}50%{transform:translateX(8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translateX(4px) scale(1.2,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-segmented-control .a{animation:pxi-segmented-control-a 1.15s}@keyframes pxi-segmented-control-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-3px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateX(-8.8px);opacity:1}50%{transform:translateX(-8.8px);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(-4px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(0);opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-segmented-control .f{animation:pxi-segmented-control-f 1.15s}@keyframes pxi-segmented-control-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}98%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSegmentedControl = forwardRef(function IconSegmentedControl2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-segmented-control", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-segmented-control ${className}` : "pxi pxi-segmented-control",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M1.75 10.75A4.75 4.75 0 0 1 6.5 6L17.5 6A4.75 4.75 0 0 1 22.25 10.75L22.25 13.25A4.75 4.75 0 0 1 17.5 18L6.5 18A4.75 4.75 0 0 1 1.75 13.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M4.5 11.15A2.4 2.4 0 0 1 6.9 8.75L9.1 8.75A2.4 2.4 0 0 1 11.5 11.15L11.5 12.85A2.4 2.4 0 0 1 9.1 15.25L6.9 15.25A2.4 2.4 0 0 1 4.5 12.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M15.25 12H18.25" })
        ]
      }
    )
  ] });
});
export {
  IconSegmentedControl
};
