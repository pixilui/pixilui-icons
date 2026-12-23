/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-scissors-cut{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-scissors-cut *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scissors-cut .a{animation:pxi-scissors-cut-a 1.05s}@keyframes pxi-scissors-cut-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(19deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(19deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scissors-cut .b{animation:pxi-scissors-cut-b 1.05s}@keyframes pxi-scissors-cut-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(-19deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(-19deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scissors-cut .s{animation:pxi-scissors-cut-s 1.05s}@keyframes pxi-scissors-cut-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-scissors-cut .a{transform-box:view-box;transform-origin:13px 12px}.pxi-scissors-cut .b{transform-box:view-box;transform-origin:13px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconScissorsCut = forwardRef(function IconScissorsCut2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-scissors-cut", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-scissors-cut ${className}` : "pxi pxi-scissors-cut",
        children: /* @__PURE__ */ jsxs("g", { className: "s", children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.75 7a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7.4 8.3L20.5 16.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 17a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.4 15.7L20.5 7.5" })
        ] })
      }
    )
  ] });
});
export {
  IconScissorsCut
};
