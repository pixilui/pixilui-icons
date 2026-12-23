/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-split-button{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-split-button *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-split-button .b{animation:pxi-split-button-b .95s}@keyframes pxi-split-button-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(1.6px)}48%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateX(-.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-split-button .a{animation:pxi-split-button-a .95s}@keyframes pxi-split-button-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(-.8px)}48%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateX(.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-split-button .c{animation:pxi-split-button-c .95s}@keyframes pxi-split-button-c{0%,8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(-180deg)}48%{transform:rotate(-180deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(8deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-split-button .t{animation:pxi-split-button-t .95s}@keyframes pxi-split-button-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(-.8px) scale(.7,1)}48%{transform:translateX(-.8px) scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSplitButton = forwardRef(function IconSplitButton2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-split-button", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-split-button ${className}` : "pxi pxi-split-button",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M13 6.5H7A4.75 4.75 0 0 0 2.25 11.25V12.75A4.75 4.75 0 0 0 7 17.5H13Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M6.75 12H9.75" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M15.75 6.5H17A4.75 4.75 0 0 1 21.75 11.25V12.75A4.75 4.75 0 0 1 17 17.5H15.75Z" }),
            /* @__PURE__ */ jsx("path", { className: "c", d: "M17.2 11.5L18.32 12.62A0.4 0.4 0 0 0 18.88 12.62L20 11.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconSplitButton
};
