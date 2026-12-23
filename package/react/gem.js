/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-gem{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gem *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gem .g{animation:pxi-gem-g .95s}@keyframes pxi-gem-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateY(-.8px) scale(.93,1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1.4px) scale(1.02)}70%{transform:translateY(.4px) scale(1.02,.98);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gem .a{animation:pxi-gem-a .95s}@keyframes pxi-gem-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,32%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}33%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gem .b{animation:pxi-gem-b .95s}@keyframes pxi-gem-b{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{stroke-dashoffset:-1;opacity:1}24.1%,44%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}45%{opacity:1}74%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gem .h{animation:pxi-gem-h .95s}@keyframes pxi-gem-h{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}50%{stroke-dashoffset:0;opacity:1}}}.pxi-gem [pathLength]{stroke-dasharray:1}.pxi-gem .g{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGem = forwardRef(function IconGem2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-gem", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-gem ${className}` : "pxi pxi-gem",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { d: "M5.96 4.44A1.8 1.8 0 0 1 7.38 3.75L16.62 3.75A1.8 1.8 0 0 1 18.04 4.44L21.3 8.6A1.4 1.4 0 0 1 21.26 10.37L13.22 19.82A1.6 1.6 0 0 1 10.78 19.82L2.74 10.37A1.4 1.4 0 0 1 2.7 8.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", pathLength: "1", d: "M2.5 9.5H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M9.5 4L8.03 9.38A0.4 0.4 0 0 0 8.04 9.62L12 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M14.5 4L15.97 9.38A0.4 0.4 0 0 1 15.96 9.62L12 20.5" })
        ] })
      }
    )
  ] });
});
export {
  IconGem
};
