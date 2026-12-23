/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-floating-button{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-floating-button *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-floating-button .b{animation:pxi-floating-button-b 1.05s}@keyframes pxi-floating-button-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.6px) scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-2.6px) scale(.98,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.4px) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-floating-button .p{animation:pxi-floating-button-p 1.05s}@keyframes pxi-floating-button-p{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:rotate(145deg)}56%{transform:rotate(135deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(4deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-floating-button .f{animation:pxi-floating-button-f 1.05s}@keyframes pxi-floating-button-f{0%,48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-floating-button .l{animation:pxi-floating-button-l 1.05s}@keyframes pxi-floating-button-l{0%,10%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}}.pxi-floating-button .b{transform-box:view-box;transform-origin:17px 22px}.pxi-floating-button .p{transform-box:view-box;transform-origin:17px 17px}.pxi-floating-button .l{transform-box:view-box;transform-origin:7px 7.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFloatingButton = forwardRef(function IconFloatingButton2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-floating-button", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-floating-button ${className}` : "pxi pxi-floating-button",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12.25 20.5H7.25A4.5 4.5 0 0 1 2.75 16V7.25A4.5 4.5 0 0 1 7.25 2.75H16A4.5 4.5 0 0 1 20.5 7.25V8.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7 7.75H13" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 17a5 5 0 1 1 10 0a5 5 0 1 1 -10 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "p", d: "M17 15.1L17 18.9M15.1 17L18.9 17" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconFloatingButton
};
