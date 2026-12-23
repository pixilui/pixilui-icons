/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-api-docs{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-api-docs *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api-docs .b{animation:pxi-api-docs-b .95s}@keyframes pxi-api-docs-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.8px) scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-2.6px) rotate(-7deg) scale(.98,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.5px) rotate(1deg) scale(1.04,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api-docs .l{animation:pxi-api-docs-l .95s}@keyframes pxi-api-docs-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateX(.3px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-api-docs .r{animation:pxi-api-docs-r .95s}@keyframes pxi-api-docs-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateX(-.3px)}90%{transform:none}}}.pxi-api-docs .b{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconApiDocs = forwardRef(function IconApiDocs2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-api-docs", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-api-docs ${className}` : "pxi pxi-api-docs",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M20 17.25H6.9A2.4 2.4 0 0 0 6.9 21.75H20V5.25A3 3 0 0 0 17 2.25H7.5A3 3 0 0 0 4.5 5.25V19.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M10.5 7.15L8.67 9.44A0.5 0.5 0 0 0 8.67 10.06L10.5 12.35" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M13.9 7.15L15.73 9.44A0.5 0.5 0 0 1 15.73 10.06L13.9 12.35" })
        ] })
      }
    )
  ] });
});
export {
  IconApiDocs
};
