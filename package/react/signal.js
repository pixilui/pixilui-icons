/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-signal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-signal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-signal .a{animation:pxi-signal-a .9s}@keyframes pxi-signal-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(1,0.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(1,0.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1,1.08)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-signal .b{animation:pxi-signal-b .9s}@keyframes pxi-signal-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1,0.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(1,0.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}47%{transform:scale(1,0.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}71%{transform:scale(1,1.08)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-signal .c{animation:pxi-signal-c .9s}@keyframes pxi-signal-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1,0.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:scale(1,0.45);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(1,0.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1,1.08)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-signal .d{animation:pxi-signal-d .9s}@keyframes pxi-signal-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,0.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(1,0.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}53%{transform:scale(1,0.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}81%{transform:scale(1,1.08)}96%{transform:none}}}.pxi-signal .a{transform-box:view-box;transform-origin:4px 20px}.pxi-signal .b{transform-box:view-box;transform-origin:9.35px 20px}.pxi-signal .c{transform-box:view-box;transform-origin:14.65px 20px}.pxi-signal .d{transform-box:view-box;transform-origin:20px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSignal = forwardRef(function IconSignal2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-signal", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-signal ${className}` : "pxi pxi-signal",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4 20L4 17" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.35 20L9.35 12.75" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M14.65 20L14.65 8.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M20 20L20 4" })
        ]
      }
    )
  ] });
});
export {
  IconSignal
};
