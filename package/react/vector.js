/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-vector{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-vector *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vector .h{animation:pxi-vector-h 1s}@keyframes pxi-vector-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-32deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vector .c{animation:pxi-vector-c 1s}@keyframes pxi-vector-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:skewX(14deg) scale(1,.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:skewX(-12deg) scale(1,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:skewX(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vector .n{animation:pxi-vector-n 1s}@keyframes pxi-vector-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-32deg) scale(1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(26deg) scale(1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-vector .h{transform-box:view-box;transform-origin:12px 5.75px}.pxi-vector .n{transform-box:view-box;transform-origin:12px 5.75px}.pxi-vector .c{transform-box:view-box;transform-origin:12px 14.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVector = forwardRef(function IconVector2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-vector", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-vector ${className}` : "pxi pxi-vector",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M2.5 16.15A1.4 1.4 0 0 1 3.9 14.75L5.6 14.75A1.4 1.4 0 0 1 7 16.15L7 17.85A1.4 1.4 0 0 1 5.6 19.25L3.9 19.25A1.4 1.4 0 0 1 2.5 17.85Z" }),
          /* @__PURE__ */ jsx("path", { d: "M17 16.15A1.4 1.4 0 0 1 18.4 14.75L20.1 14.75A1.4 1.4 0 0 1 21.5 16.15L21.5 17.85A1.4 1.4 0 0 1 20.1 19.25L18.4 19.25A1.4 1.4 0 0 1 17 17.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M9.75 4.9A1.4 1.4 0 0 1 11.15 3.5L12.85 3.5A1.4 1.4 0 0 1 14.25 4.9L14.25 6.6A1.4 1.4 0 0 1 12.85 8L11.15 8A1.4 1.4 0 0 1 9.75 6.6Z" }),
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.75 5.75H4M14.25 5.75H20" }),
            /* @__PURE__ */ jsx("path", { d: "M2.7 5.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM3 5.75L3.01 5.75M20.7 5.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM21 5.75L21.01 5.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.75 6.6C6.6 8.1 4.9 11 4.75 14.75M14.25 6.6C17.4 8.1 19.1 11 19.25 14.75" })
        ]
      }
    )
  ] });
});
export {
  IconVector
};
