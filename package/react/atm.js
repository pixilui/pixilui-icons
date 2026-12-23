/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-atm{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-atm *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-atm .c{animation:pxi-atm-c 1.05s}@keyframes pxi-atm-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(-4px) scale(1,.12)}32%{transform:translateY(-4px) scale(1,.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1,.6)}56%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1,1.07)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-atm .m{animation:pxi-atm-m 1.05s}@keyframes pxi-atm-m{0%,24%{transform:none;animation-timing-function:ease-in-out}32%{transform:translateX(-.6px);animation-timing-function:ease-in-out}40%{transform:translateX(.6px);animation-timing-function:ease-in-out}48%{transform:translateX(-.6px);animation-timing-function:ease-in-out}56%{transform:translateX(.6px);animation-timing-function:ease-in-out}66%{transform:none}}}.pxi-atm .c{transform-box:view-box;transform-origin:12px 6.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAtm = forwardRef(function IconAtm2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-atm", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-atm ${className}` : "pxi pxi-atm",
        children: [
          /* @__PURE__ */ jsx("path", { className: "m", d: "M6 10.5H5A2.75 2.75 0 0 1 2.25 7.75V5.25A2.75 2.75 0 0 1 5 2.5H19A2.75 2.75 0 0 1 21.75 5.25V7.75A2.75 2.75 0 0 1 19 10.5H18" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M5.5 6.5H18.5" }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M7 6.5V18.5A3 3 0 0 0 10 21.5H14A3 3 0 0 0 17 18.5V6.5" }),
            /* @__PURE__ */ jsx("path", { d: "M9.75 14.75a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconAtm
};
