/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-scale{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-scale *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scale .b{animation:pxi-scale-b 1.15s}@keyframes pxi-scale-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scale .l{animation:pxi-scale-l 1.15s}@keyframes pxi-scale-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scale .r{animation:pxi-scale-r 1.15s}@keyframes pxi-scale-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-scale .b{transform-box:view-box;transform-origin:12px 6px}.pxi-scale .l{transform-box:view-box;transform-origin:4.5px 6px}.pxi-scale .r{transform-box:view-box;transform-origin:19.5px 6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconScale = forwardRef(function IconScale2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-scale", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-scale ${className}` : "pxi pxi-scale",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M12 3V20.75M7.5 20.75H16.5" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.5 6H19.5" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M4.5 6L1.9 13A2.75 2.75 0 0 0 7.1 13Z" }),
            /* @__PURE__ */ jsx("path", { className: "r", d: "M19.5 6L16.9 13A2.75 2.75 0 0 0 22.1 13Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconScale
};
