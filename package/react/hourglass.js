/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hourglass{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hourglass *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hourglass .h{animation:pxi-hourglass-h 1.15s}@keyframes pxi-hourglass-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(-.6px) rotate(204deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(.4px) rotate(172deg)}64%{transform:rotate(182deg)}74%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hourglass .s{animation:pxi-hourglass-s 1.15s}@keyframes pxi-hourglass-s{0%,36%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(.2,1)}92%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hourglass .t{animation:pxi-hourglass-t 1.15s}@keyframes pxi-hourglass-t{0%,36%{transform:scale(1)}38%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:scale(1.2,1)}100%{transform:none}}}.pxi-hourglass .h{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHourglass = forwardRef(function IconHourglass2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hourglass", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hourglass ${className}` : "pxi pxi-hourglass",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.75 2.75H19.25M4.75 21.25H19.25" }),
          /* @__PURE__ */ jsx("path", { d: "M6.5 2.75V6.5C6.5 9.5 10.5 10 10.5 12C10.5 14 6.5 14.5 6.5 17.5V21.25M17.5 2.75V6.5C17.5 9.5 13.5 10 13.5 12C13.5 14 17.5 14.5 17.5 17.5V21.25" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M9.5 17.75H14.5" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M9.5 6.5H14.5" })
        ] })
      }
    )
  ] });
});
export {
  IconHourglass
};
