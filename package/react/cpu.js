/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cpu{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cpu *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cpu .c{animation:pxi-cpu-c .9s}@keyframes pxi-cpu-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:rotate(-60deg) scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:rotate(100deg) scale(1.25)}74%{transform:rotate(90deg) scale(.96)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cpu .p{animation:pxi-cpu-p .52s calc(var(--i)*80ms)}@keyframes pxi-cpu-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.18)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cpu .f{animation:pxi-cpu-f .9s}@keyframes pxi-cpu-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.05)}70%{transform:none}}}.pxi-cpu .c{transform-box:view-box;transform-origin:12px 12px}.pxi-cpu .p{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCpu = forwardRef(function IconCpu2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cpu", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cpu ${className}` : "pxi pxi-cpu",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M5 8.75A3.75 3.75 0 0 1 8.75 5L15.25 5A3.75 3.75 0 0 1 19 8.75L19 15.25A3.75 3.75 0 0 1 15.25 19L8.75 19A3.75 3.75 0 0 1 5 15.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9 10.6A1.6 1.6 0 0 1 10.6 9L13.4 9A1.6 1.6 0 0 1 15 10.6L15 13.4A1.6 1.6 0 0 1 13.4 15L10.6 15A1.6 1.6 0 0 1 9 13.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "0" }, d: "M9 5L9 2.25M15 5L15 2.25" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "1" }, d: "M19 9L21.75 9M19 15L21.75 15" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "2" }, d: "M15 19L15 21.75M9 19L9 21.75" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "3" }, d: "M5 15L2.25 15M5 9L2.25 9" })
        ]
      }
    )
  ] });
});
export {
  IconCpu
};
