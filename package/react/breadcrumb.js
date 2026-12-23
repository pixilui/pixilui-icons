/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-breadcrumb{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-breadcrumb *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-breadcrumb .a{animation:pxi-breadcrumb-a .95s}@keyframes pxi-breadcrumb-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1.4px) scale(.85);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(2.6px)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-breadcrumb .b{animation:pxi-breadcrumb-b .95s}@keyframes pxi-breadcrumb-b{0%,20%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateX(3.2px) scale(1,.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-.4px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-breadcrumb .c{animation:pxi-breadcrumb-c .95s}@keyframes pxi-breadcrumb-c{0%,32%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(3.2px) scale(1,.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(-.4px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-breadcrumb .d{animation:pxi-breadcrumb-d .95s}@keyframes pxi-breadcrumb-d{0%,46%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(1.4px) scale(1,1.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1,.9)}97%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBreadcrumb = forwardRef(function IconBreadcrumb2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-breadcrumb", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-breadcrumb ${className}` : "pxi pxi-breadcrumb",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.25 12a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9 8.5L11.87 11.59A0.6 0.6 0 0 1 11.87 12.41L9 15.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M14.25 8.5L17.12 11.59A0.6 0.6 0 0 1 17.12 12.41L14.25 15.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M20.75 10L20.75 14" })
        ]
      }
    )
  ] });
});
export {
  IconBreadcrumb
};
