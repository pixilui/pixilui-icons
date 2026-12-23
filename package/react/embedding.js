/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-embedding{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-embedding *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-embedding .a{animation:pxi-embedding-a 1s}@keyframes pxi-embedding-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:rotate(-50deg) scale(1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(6deg) scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.06)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-embedding .v{animation:pxi-embedding-v 1s}@keyframes pxi-embedding-v{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,42%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}43%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-embedding .b{animation:pxi-embedding-b 1s}@keyframes pxi-embedding-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-3.6px,3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translate(1.2px,-.8px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-embedding .c{animation:pxi-embedding-c 1s}@keyframes pxi-embedding-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-3px,-3.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translate(1px,1px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-embedding .e{animation:pxi-embedding-e 1s}@keyframes pxi-embedding-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(3.6px,-2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translate(-1px,1px)}74%{transform:none}}}.pxi-embedding [pathLength]{stroke-dasharray:1}.pxi-embedding .a{transform-box:view-box;transform-origin:10.6px 9.1px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEmbedding = forwardRef(function IconEmbedding2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-embedding", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-embedding ${className}` : "pxi pxi-embedding",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 3L3 18A3 3 0 0 0 6 21L21 21" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.6 8.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.9 8.5L8.91 8.5M11.6 7.7a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.9 7.7L11.91 7.7M10.7 11a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11 11L11.01 11" }),
          /* @__PURE__ */ jsx("path", { className: "v", pathLength: "1", d: "M10.6 4.3A4.8 4.8 0 1 1 10.59 4.3" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.2 12.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.5 12.25L18.51 12.25" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M16.7 16.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17 16.5L17.01 16.5" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M8.45 17.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.75 17.25L8.76 17.25" })
        ]
      }
    )
  ] });
});
export {
  IconEmbedding
};
