/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-distillation{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-distillation *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distillation .f{animation:pxi-distillation-f 1.2s}@keyframes pxi-distillation-f{0%{animation-timing-function:ease-in-out}12%{transform:rotate(-6deg);animation-timing-function:ease-in-out}24%{transform:rotate(6deg);animation-timing-function:ease-in-out}36%{transform:rotate(-3deg);animation-timing-function:ease-in-out}48%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distillation .w{animation:pxi-distillation-w 1.2s}@keyframes pxi-distillation-w{0%{animation-timing-function:ease-in-out}14%{transform:translateY(-1px);animation-timing-function:ease-in-out}28%{transform:translateY(.8px);animation-timing-function:ease-in-out}42%{transform:translateY(-.5px);animation-timing-function:ease-in-out}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distillation .t{animation:pxi-distillation-t 1.2s}@keyframes pxi-distillation-t{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distillation .d{animation:pxi-distillation-d 1.2s}@keyframes pxi-distillation-d{0%,46%{transform:translateY(-2px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(0) scale(1.7);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}74%{transform:translateY(5.6px) scale(1.7);opacity:1}78%{transform:translateY(6px) scale(1);opacity:0}100%{transform:translateY(6px) scale(1);opacity:0}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-distillation .c{animation:pxi-distillation-c 1.2s}@keyframes pxi-distillation-c{0%,72%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(1px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}95%{transform:none}}}.pxi-distillation [pathLength]{stroke-dasharray:1}.pxi-distillation .f{transform-box:view-box;transform-origin:7.5px 13px}.pxi-distillation .c{transform-box:view-box;transform-origin:18.25px 21.6px}.pxi-distillation .d{opacity:0}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDistillation = forwardRef(function IconDistillation2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-distillation", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-distillation ${className}` : "pxi pxi-distillation",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.5 2.5H9.5M6 2.5V6.1A5.6 5.6 0 1 0 9 6.1V2.5" }),
            /* @__PURE__ */ jsx("path", { className: "w", d: "M2.9 12.1C4.6 11 6 13 7.6 12.1C9.2 11.2 10.4 11.6 12.1 12.1" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "t", pathLength: "1", d: "M12.6 7.9H15.75A2.5 2.5 0 0 1 18.25 10.4" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M17.95 13a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.25 13L18.26 13" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M14.25 15.5V18A3.6 3.6 0 0 0 17.85 21.6H18.65A3.6 3.6 0 0 0 22.25 18V15.5" })
        ]
      }
    )
  ] });
});
export {
  IconDistillation
};
