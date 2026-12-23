/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-screens{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-screens *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-screens .o{animation:pxi-redraw .8s linear}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-screens .b{animation:pxi-screens-b .8s}@keyframes pxi-screens-b{40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{transform:scaleY(.7)}75%{transform:scaleY(1.08)}}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}}.pxi-screens .o{stroke-dasharray:1}.pxi-screens .b{transform-origin:50% 100%}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconScreens = forwardRef(function IconScreens2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-screens", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-screens ${className}` : "pxi pxi-screens",
        children: [
          /* @__PURE__ */ jsx("path", { className: "o", pathLength: "1", d: "M2.25 7.25A4.25 4.25 0 0 1 6.5 3L17.5 3A4.25 4.25 0 0 1 21.75 7.25L21.75 12.75A4.25 4.25 0 0 1 17.5 17L6.5 17A4.25 4.25 0 0 1 2.25 12.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 17V21M8.25 21H15.75" })
        ]
      }
    )
  ] });
});
export {
  IconScreens
};
