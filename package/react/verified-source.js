/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-verified-source{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-verified-source *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-verified-source .k{animation:pxi-verified-source-k .95s}@keyframes pxi-verified-source-k{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1}58%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-verified-source .l{animation:pxi-verified-source-l .95s}@keyframes pxi-verified-source-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(-.8px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-verified-source .r{animation:pxi-verified-source-r .95s}@keyframes pxi-verified-source-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(.8px)}76%{transform:none}}}.pxi-verified-source [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVerifiedSource = forwardRef(function IconVerifiedSource2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-verified-source", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-verified-source ${className}` : "pxi pxi-verified-source",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.25 3.5H6A3 3 0 0 0 3 6.5V17.5A3 3 0 0 0 6 20.5H7.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M16.75 3.5H18A3 3 0 0 1 21 6.5V17.5A3 3 0 0 1 18 20.5H16.75" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M8.04 12.42L10.59 14.87A0.4 0.4 0 0 0 11.17 14.84L15.96 9.01" })
        ]
      }
    )
  ] });
});
export {
  IconVerifiedSource
};
