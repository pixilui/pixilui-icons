/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pin{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pin *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pin .p{animation:pxi-pin-p .85s}@keyframes pxi-pin-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-1.6px) rotate(16deg)}38%{transform:translateY(-1.6px) rotate(16deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(1.8px) rotate(0deg)}58%{transform:translateY(1.8px);animation-timing-function:ease-in-out}66%{transform:translateY(1.4px) rotate(-4deg);animation-timing-function:ease-in-out}74%{transform:translateY(1px) rotate(3deg);animation-timing-function:ease-in-out}84%{transform:translateY(.3px) rotate(-1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pin .n{animation:pxi-pin-n .85s}@keyframes pxi-pin-n{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1,.72)}64%{transform:scale(1,.72);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pin .h{animation:pxi-pin-h .85s}@keyframes pxi-pin-h{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.08,.92)}70%{transform:none}}}.pxi-pin .p{transform-box:view-box;transform-origin:12px 21.5px}.pxi-pin .n{transform-box:view-box;transform-origin:12px 14.5px}.pxi-pin .h{transform-box:view-box;transform-origin:12px 14.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPin = forwardRef(function IconPin2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pin", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pin ${className}` : "pxi pxi-pin",
        children: /* @__PURE__ */ jsxs("g", { className: "p", children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M9 3H15M9.75 3V8.5L7.2 11.6A1.75 1.75 0 0 0 8.55 14.5H15.45A1.75 1.75 0 0 0 16.8 11.6L14.25 8.5V3" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M12 14.5V21.5" })
        ] })
      }
    )
  ] });
});
export {
  IconPin
};
