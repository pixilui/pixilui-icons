/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-object-detection{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-object-detection *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-object-detection .b{animation:pxi-object-detection-b 1s}@keyframes pxi-object-detection-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translate(3.4px,-2.6px) scale(.72);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translate(-3px,2px) scale(.78);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(.97)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-object-detection .m{animation:pxi-object-detection-m 1s}@keyframes pxi-object-detection-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(1.2px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateX(-1.2px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.14)}88%{transform:none}}}.pxi-object-detection .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconObjectDetection = forwardRef(function IconObjectDetection2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-object-detection", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-object-detection ${className}` : "pxi pxi-object-detection",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8" }),
            /* @__PURE__ */ jsx("path", { d: "M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8" }),
            /* @__PURE__ */ jsx("path", { d: "M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16" }),
            /* @__PURE__ */ jsx("path", { d: "M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M7.25 8.5H14.75V13.25A3.75 3.75 0 0 1 7.25 13.25ZM14.75 9.75H15.75A1.9 1.9 0 0 1 15.75 13.55H14.7" })
        ]
      }
    )
  ] });
});
export {
  IconObjectDetection
};
