/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-gantt{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gantt *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gantt .a{animation:pxi-gantt-a .9s}@keyframes pxi-gantt-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(3px)}50%{transform:translateX(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gantt .b{animation:pxi-gantt-b .9s}@keyframes pxi-gantt-b{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateX(2.6px)}54%{transform:translateX(2.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gantt .c{animation:pxi-gantt-c .9s}@keyframes pxi-gantt-c{0%,26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(1.8px)}58%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(-.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGantt = forwardRef(function IconGantt2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-gantt", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-gantt ${className}` : "pxi pxi-gantt",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 3V21" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.25 5.45A1.7 1.7 0 0 1 7.95 3.75L13.05 3.75A1.7 1.7 0 0 1 14.75 5.45L14.75 5.8A1.7 1.7 0 0 1 13.05 7.5L7.95 7.5A1.7 1.7 0 0 1 6.25 5.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.75 11.8A1.7 1.7 0 0 1 11.45 10.1L16.55 10.1A1.7 1.7 0 0 1 18.25 11.8L18.25 12.15A1.7 1.7 0 0 1 16.55 13.85L11.45 13.85A1.7 1.7 0 0 1 9.75 12.15Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12.75 18.2A1.7 1.7 0 0 1 14.45 16.5L19.55 16.5A1.7 1.7 0 0 1 21.25 18.2L21.25 18.55A1.7 1.7 0 0 1 19.55 20.25L14.45 20.25A1.7 1.7 0 0 1 12.75 18.55Z" })
        ]
      }
    )
  ] });
});
export {
  IconGantt
};
