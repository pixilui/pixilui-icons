/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-freeze-column{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-freeze-column *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-freeze-column .a{animation:pxi-freeze-column-a 1.15s}@keyframes pxi-freeze-column-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-4px) scale(.6,1);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{transform:translateX(-4px) scale(.6,1);opacity:0}56%{transform:translateX(-4px) scale(.6,1);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{opacity:1}84%{transform:translateX(.5px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-freeze-column .b{animation:pxi-freeze-column-b 1.15s}@keyframes pxi-freeze-column-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(-6.75px)}50%{transform:translateX(-6.75px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(.5px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-freeze-column .p{animation:pxi-freeze-column-p 1.15s}@keyframes pxi-freeze-column-p{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateX(-.7px) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-freeze-column .i{animation:pxi-freeze-column-i 1.15s}@keyframes pxi-freeze-column-i{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1,1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFreezeColumn = forwardRef(function IconFreezeColumn2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-freeze-column", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-freeze-column ${className}` : "pxi pxi-freeze-column",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M2.25 5.15A2.4 2.4 0 0 1 4.65 2.75L6.1 2.75A2.4 2.4 0 0 1 8.5 5.15L8.5 18.85A2.4 2.4 0 0 1 6.1 21.25L4.65 21.25A2.4 2.4 0 0 1 2.25 18.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "i", d: "M5.38 7.5V16.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M11.5 6.75A1.75 1.75 0 0 1 13.25 5L13.75 5A1.75 1.75 0 0 1 15.5 6.75L15.5 17.25A1.75 1.75 0 0 1 13.75 19L13.25 19A1.75 1.75 0 0 1 11.5 17.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.25 6.75A1.75 1.75 0 0 1 20 5L20.5 5A1.75 1.75 0 0 1 22.25 6.75L22.25 17.25A1.75 1.75 0 0 1 20.5 19L20 19A1.75 1.75 0 0 1 18.25 17.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconFreezeColumn
};
