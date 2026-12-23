/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-toggle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-toggle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toggle .k{animation:pxi-toggle-k .9s}@keyframes pxi-toggle-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateX(-3.6px) scale(1.25,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(-8.6px) scale(.92,1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateX(-8px)}50%{transform:translateX(-8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(-4px) scale(1.25,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateX(.6px) scale(.92,1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toggle .b{animation:pxi-toggle-b .9s}@keyframes pxi-toggle-b{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateX(-.6px)}44%{transform:none}62%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}77%{transform:translateX(.6px)}94%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconToggle = forwardRef(function IconToggle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-toggle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-toggle ${className}` : "pxi pxi-toggle",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M1.75 12A6.25 6.25 0 0 1 8 5.75L16 5.75A6.25 6.25 0 0 1 22.25 12L22.25 12A6.25 6.25 0 0 1 16 18.25L8 18.25A6.25 6.25 0 0 1 1.75 12Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M12.9 12a3.1 3.1 0 1 1 6.2 0a3.1 3.1 0 1 1 -6.2 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconToggle
};
