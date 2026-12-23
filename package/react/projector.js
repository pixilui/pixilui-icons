/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-projector{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-projector *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-projector .b{animation:pxi-projector-b .9s}@keyframes pxi-projector-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.8px) scale(1.02,.93)}26%{transform:translateY(.8px) scale(1.02,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-1px)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-projector .c{animation:pxi-projector-c .9s}@keyframes pxi-projector-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.45)}26%{transform:scale(.45);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.3)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-projector .l{animation:pxi-projector-l .58s calc(var(--i)*70ms)}@keyframes pxi-projector-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(1,0)}34%{transform:translateY(-1px) scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.4px) scale(1,1.45)}100%{transform:translateY(0) scale(1)}}}.pxi-projector .l{transform-box:view-box;transform-origin:12px 16.5px}.pxi-projector .b{transform-box:view-box;transform-origin:12px 14.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconProjector = forwardRef(function IconProjector2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-projector", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-projector ${className}` : "pxi pxi-projector",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 8A3.5 3.5 0 0 1 5.75 4.5L18.25 4.5A3.5 3.5 0 0 1 21.75 8L21.75 11A3.5 3.5 0 0 1 18.25 14.5L5.75 14.5A3.5 3.5 0 0 1 2.25 11Z" }),
            /* @__PURE__ */ jsx("path", { className: "c", d: "M13.1 9.5a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M6.2 9.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.5 9.5L6.51 9.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M15.5 17V20.75" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M10.75 17L9.25 20" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M20 17L21.25 19.5" })
        ]
      }
    )
  ] });
});
export {
  IconProjector
};
