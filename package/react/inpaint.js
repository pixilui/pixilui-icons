/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-inpaint{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-inpaint *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inpaint .s{animation:pxi-inpaint-s 1.2s}@keyframes pxi-inpaint-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translate(-4px,-3.4px) rotate(-30deg) scale(.8);animation-timing-function:ease-in-out}28%{transform:translate(4px,-2px) rotate(10deg) scale(.8);animation-timing-function:ease-in-out}42%{transform:translate(-4px,1px) rotate(-10deg) scale(.8);animation-timing-function:ease-in-out}56%{transform:translate(4px,3.2px) rotate(30deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(96deg) scale(1.14)}92%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inpaint .d{animation:pxi-inpaint-d 1.2s}@keyframes pxi-inpaint-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(20deg) scale(1.18);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(80deg) scale(1.18);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(126deg) scale(.96)}92%{transform:rotate(120deg)}100%{transform:rotate(120deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inpaint .f{animation:pxi-inpaint-f 1.2s}@keyframes pxi-inpaint-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-5deg) scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(5deg) scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-1deg)}94%{transform:none}}}.pxi-inpaint .d{transform-box:view-box;transform-origin:12px 12px}.pxi-inpaint .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconInpaint = forwardRef(function IconInpaint2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-inpaint", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-inpaint ${className}` : "pxi pxi-inpaint",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M17.25 12A5.25 5.25 0 0 1 16.4 14.86M14.62 16.55A5.25 5.25 0 0 1 11.73 17.24M9.38 16.55A5.25 5.25 0 0 1 7.32 14.38M6.75 12A5.25 5.25 0 0 1 7.6 9.14M9.37 7.45A5.25 5.25 0 0 1 12.27 6.76M14.62 7.45A5.25 5.25 0 0 1 16.68 9.62" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 9.2Q12.56 11.44 14.8 12Q12.56 12.56 12 14.8Q11.44 12.56 9.2 12Q11.44 11.44 12 9.2Z" })
        ]
      }
    )
  ] });
});
export {
  IconInpaint
};
