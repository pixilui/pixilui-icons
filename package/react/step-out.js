/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-step-out{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-step-out *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-out .d{animation:pxi-step-out-d .85s}@keyframes pxi-step-out-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(1.4px) scale(1.4,.6);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-3px) scale(.8,1.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(.8px) scale(1.1,.9)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-out .a{animation:pxi-step-out-a .85s}@keyframes pxi-step-out-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(3px) scale(1.08,.85);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-10px);opacity:0}39%{transform:translateY(8px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}68%{transform:translateY(-1.8px)}88%{transform:translateY(.3px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStepOut = forwardRef(function IconStepOut2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-step-out", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-step-out ${className}` : "pxi pxi-step-out",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 13.5L12 3.25M7.75 7L11.36 3.39A0.9 0.9 0 0 1 12.64 3.39L16.25 7" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M9.9 19a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconStepOut
};
