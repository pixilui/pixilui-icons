/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cart-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cart-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cart-remove .c{animation:pxi-cart-remove-c .95s}@keyframes pxi-cart-remove-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-1px) rotate(-13deg)}40%{transform:translateX(-1px) rotate(-13deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateX(.6px) rotate(4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(-1deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cart-remove .s{animation:pxi-cart-remove-s .95s}@keyframes pxi-cart-remove-s{0%,12%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translate(-9px,2.4px) rotate(-13deg);opacity:0}33%,48%{transform:translateX(5px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}74%{transform:translateX(-.8px) scale(1.12,1)}90%{transform:none}}}.pxi-cart-remove .c{transform-box:view-box;transform-origin:9.5px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCartRemove = forwardRef(function IconCartRemove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cart-remove", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cart-remove ${className}` : "pxi pxi-cart-remove",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M2 3H3.4A1.75 1.75 0 0 1 5.1 4.4L7 14.4A2.5 2.5 0 0 0 9.45 16.4H17.2A2.5 2.5 0 0 0 19.6 14.5L21.25 8.4A1.2 1.2 0 0 0 20.1 6.9H5.6" }),
            /* @__PURE__ */ jsx("path", { className: "w", d: "M9.2 20.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.5 20.25L9.51 20.25M16.95 20.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.25 20.25L17.26 20.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M10.5 11.6H16" })
        ]
      }
    )
  ] });
});
export {
  IconCartRemove
};
