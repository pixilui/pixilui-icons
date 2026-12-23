/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-search-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-search-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-code .l{animation:pxi-search-code-l 1.05s}@keyframes pxi-search-code-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-1.6px,.8px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(1.6px,-1px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-code .a{animation:pxi-search-code-a 1.05s}@keyframes pxi-search-code-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-code .b{animation:pxi-search-code-b 1.05s}@keyframes pxi-search-code-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-search-code .l{transform-box:view-box;transform-origin:10.75px 10.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSearchCode = forwardRef(function IconSearchCode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-search-code", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-search-code ${className}` : "pxi pxi-search-code",
        children: /* @__PURE__ */ jsxs("g", { className: "l", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 10.75a8 8 0 1 1 16 0a8 8 0 1 1 -16 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M16.75 16.75L21.25 21.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.6 8L6.24 10.4A0.5 0.5 0 0 0 6.24 11.1L8.6 13.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.9 8L15.26 10.4A0.5 0.5 0 0 1 15.26 11.1L12.9 13.5" })
        ] })
      }
    )
  ] });
});
export {
  IconSearchCode
};
