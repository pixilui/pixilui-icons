/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-model-arena{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-model-arena *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model-arena .a{animation:pxi-model-arena-a 1s}@keyframes pxi-model-arena-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:rotate(-15deg)}32%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateX(1px) rotate(7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-.6px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model-arena .b{animation:pxi-model-arena-b 1s}@keyframes pxi-model-arena-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:rotate(15deg)}32%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateX(-1px) rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(.6px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}}.pxi-model-arena .a{transform-box:view-box;transform-origin:12px 13px}.pxi-model-arena .b{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconModelArena = forwardRef(function IconModelArena2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-model-arena", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-model-arena ${className}` : "pxi pxi-model-arena",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.04 3.74A1 1 0 0 1 5.09 2.8L6.59 2.88A0.8 0.8 0 0 1 7.12 3.12L16.05 12.25A0.5 0.5 0 0 1 16.05 12.95L13.76 15.24A0.5 0.5 0 0 1 13.05 15.24L4.15 6.25A0.8 0.8 0 0 1 3.92 5.64Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 17.4L18.2 11.2M16.1 15.3L20.75 20" })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M13.6 6.4L17.1 2.9L20.1 2.75L20.1 6L16.4 9.75M5.8 11.2L12 17.4M7.9 15.3L3.25 20" }) })
        ]
      }
    )
  ] });
});
export {
  IconModelArena
};
