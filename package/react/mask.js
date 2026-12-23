/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mask{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mask *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mask .c{animation:pxi-mask-c .95s}@keyframes pxi-mask-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-40deg) scale(.55);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(194deg) scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(176deg) scale(.98)}94%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mask .f{animation:pxi-mask-f .95s}@keyframes pxi-mask-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.95)}34%{transform:scale(.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.04)}80%{transform:none}}}.pxi-mask .c{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMask = forwardRef(function IconMask2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mask", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mask ${className}` : "pxi pxi-mask",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.25 12a4.75 4.75 0 1 1 9.5 0a4.75 4.75 0 1 1 -9.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M5.75 18.25L8.4 15.6M15.6 8.4L18.25 5.75" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconMask
};
