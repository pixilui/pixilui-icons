/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hanger{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hanger *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hanger .h{animation:pxi-hanger-h 1.15s}@keyframes pxi-hanger-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}.pxi-hanger .h{transform-box:view-box;transform-origin:12px 3.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHanger = forwardRef(function IconHanger2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hanger", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hanger ${className}` : "pxi pxi-hanger",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M9.4 5.6A2.6 2.6 0 1 1 13.1 7.95C12.4 8.3 12 8.8 12 9.5V10.4" }),
          /* @__PURE__ */ jsx("path", { d: "M12 10.4L21 16.1A1.75 1.75 0 0 1 20.05 19.35H3.95A1.75 1.75 0 0 1 3 16.1Z" })
        ] })
      }
    )
  ] });
});
export {
  IconHanger
};
