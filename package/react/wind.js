/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-wind{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-wind *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wind .a{animation:pxi-wind-a .95s}@keyframes pxi-wind-a{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{stroke-dashoffset:-1;opacity:1}22.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wind .b{animation:pxi-wind-b .95s}@keyframes pxi-wind-b{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,21%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wind .c{animation:pxi-wind-c .95s}@keyframes pxi-wind-c{0%,10%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{stroke-dashoffset:-1;opacity:1}28.1%,38%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}39%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}}.pxi-wind [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWind = forwardRef(function IconWind2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-wind", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-wind ${className}` : "pxi pxi-wind",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M2.75 8.75H11.5A2.88 2.88 0 1 0 8.75 5" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M2.75 12.5H18.25A3 3 0 1 0 15.4 8.6" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M2.75 16.25H12.75A2.6 2.6 0 1 1 10.25 19.6" })
        ]
      }
    )
  ] });
});
export {
  IconWind
};
