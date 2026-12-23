/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-type-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-type-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-type-check .t{animation:pxi-type-check-t 1.05s}@keyframes pxi-type-check-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-14deg)}26%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(1.5deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-type-check .k{animation:pxi-type-check-k 1.05s}@keyframes pxi-type-check-k{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,46%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}47%{opacity:1}74%{stroke-dashoffset:0;opacity:1}}}.pxi-type-check [pathLength]{stroke-dasharray:1}.pxi-type-check .t{transform-box:view-box;transform-origin:9.5px 18.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTypeCheck = forwardRef(function IconTypeCheck2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-type-check", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-type-check ${className}` : "pxi pxi-type-check",
        children: [
          /* @__PURE__ */ jsx("g", { className: "t", children: /* @__PURE__ */ jsx("path", { d: "M3 7.75V6.5A2 2 0 0 1 5 4.5H14A2 2 0 0 1 16 6.5V7.75M9.5 4.5V18.5M7 18.5H12" }) }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M14.58 16.79L16.74 18.87A0.4 0.4 0 0 0 17.32 18.83L21.42 13.85" })
        ]
      }
    )
  ] });
});
export {
  IconTypeCheck
};
