/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-browser-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-browser-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-code .d{animation:pxi-browser-code-d .9s}@keyframes pxi-browser-code-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(-.5px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-code .a{animation:pxi-browser-code-a .9s}@keyframes pxi-browser-code-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(2.4px) scale(.2);opacity:0}21%,32%{transform:translateX(5px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}60%{transform:translateX(-1.6px) scale(1.15)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-code .b{animation:pxi-browser-code-b .9s}@keyframes pxi-browser-code-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(-2.4px) scale(.2);opacity:0}21%,32%{transform:translateX(-5px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}60%{transform:translateX(1.6px) scale(1.15)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-code .w{animation:pxi-browser-code-w .9s}@keyframes pxi-browser-code-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.93)}32%{transform:scale(.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.05)}76%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrowserCode = forwardRef(function IconBrowserCode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-browser-code", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-browser-code ${className}` : "pxi pxi-browser-code",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16ZM3 8.75H21" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M6.2 5.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.5 5.9L6.51 5.9M8.95 5.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.25 5.9L9.26 5.9" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.75 12L7.39 14.48A0.6 0.6 0 0 0 7.4 15.31L9.75 17.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.25 12L16.61 14.48A0.6 0.6 0 0 1 16.6 15.31L14.25 17.75" })
        ]
      }
    )
  ] });
});
export {
  IconBrowserCode
};
