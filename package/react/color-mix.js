/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-color-mix{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-color-mix *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-color-mix .w{animation:pxi-color-mix-w 1.1s}@keyframes pxi-color-mix-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(134deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(116deg)}94%{transform:rotate(120deg)}100%{transform:rotate(120deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-color-mix .a{animation:pxi-color-mix-a 1.1s}@keyframes pxi-color-mix-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-color-mix .b{animation:pxi-color-mix-b 1.1s}@keyframes pxi-color-mix-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(1.4px,-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(-1px,.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-color-mix .c{animation:pxi-color-mix-c 1.1s}@keyframes pxi-color-mix-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-1.4px,-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(1px,.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-color-mix .w{transform-box:view-box;transform-origin:12px 12.69px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconColorMix = forwardRef(function IconColorMix2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-color-mix", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-color-mix ${className}` : "pxi pxi-color-mix",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.75 8.07a5.25 5.25 0 1 1 10.5 0a5.25 5.25 0 1 1 -10.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 15a5.25 5.25 0 1 1 10.5 0a5.25 5.25 0 1 1 -10.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M10.75 15a5.25 5.25 0 1 1 10.5 0a5.25 5.25 0 1 1 -10.5 0Z" })
        ] })
      }
    )
  ] });
});
export {
  IconColorMix
};
