/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-vending-machine{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-vending-machine *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vending-machine .c{animation:pxi-vending-machine-c 1.05s}@keyframes pxi-vending-machine-c{0%{animation-timing-function:ease-in-out}8%{transform:translateX(-.6px);animation-timing-function:ease-in-out}16%{transform:translateX(.6px);animation-timing-function:ease-in-out}24%{transform:translateX(-.4px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(5.5px);opacity:0}47%,58%{transform:translateY(-3px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{opacity:1}82%{transform:scale(1.12)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vending-machine .f{animation:pxi-vending-machine-f 1.05s}@keyframes pxi-vending-machine-f{0%{animation-timing-function:ease-in-out}8%{transform:translateX(-.8px) rotate(-1.4deg);animation-timing-function:ease-in-out}16%{transform:translateX(.8px) rotate(1.4deg);animation-timing-function:ease-in-out}24%{transform:translateX(-.6px);animation-timing-function:ease-in-out}32%{transform:none}44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vending-machine .b{animation:pxi-vending-machine-b 1.05s}@keyframes pxi-vending-machine-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}8%{transform:scale(1.8)}28%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vending-machine .s{animation:pxi-vending-machine-s 1.05s}@keyframes pxi-vending-machine-s{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(1px) scale(1.12,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVendingMachine = forwardRef(function IconVendingMachine2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-vending-machine", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-vending-machine ${className}` : "pxi pxi-vending-machine",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M3.5 5.75A3.75 3.75 0 0 1 7.25 2L16.75 2A3.75 3.75 0 0 1 20.5 5.75L20.5 18.25A3.75 3.75 0 0 1 16.75 22L7.25 22A3.75 3.75 0 0 1 3.5 18.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M6.25 6.6A1.6 1.6 0 0 1 7.85 5L12.4 5A1.6 1.6 0 0 1 14 6.6L14 12.9A1.6 1.6 0 0 1 12.4 14.5L7.85 14.5A1.6 1.6 0 0 1 6.25 12.9ZM6.25 9.75H14" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17.25 6V8.5" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M8.6 7.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.9 7.6L8.91 7.6M11.1 7.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.4 7.6L11.41 7.6M8.6 12.3a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.9 12.3L8.91 12.3" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M11.1 12.3a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.4 12.3L11.41 12.3" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M7 18H14.5" })
        ]
      }
    )
  ] });
});
export {
  IconVendingMachine
};
