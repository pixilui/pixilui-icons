/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-armchair{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-armchair *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-armchair .c{animation:pxi-armchair-c 1.05s}@keyframes pxi-armchair-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-armchair .c{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArmchair = forwardRef(function IconArmchair2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-armchair", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-armchair ${className}` : "pxi pxi-armchair",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M6.5 9.5V7A4 4 0 0 1 10.5 3H13.5A4 4 0 0 1 17.5 7V9.5" }),
          /* @__PURE__ */ jsx("path", { d: "M7.5 14.75V11.75A2.25 2.25 0 1 0 4 13.6V16.5A2.5 2.5 0 0 0 6.5 19H17.5A2.5 2.5 0 0 0 20 16.5V13.6A2.25 2.25 0 1 0 16.5 11.75V14.75Z" }),
          /* @__PURE__ */ jsx("path", { d: "M7 19V21.25M17 19V21.25" })
        ] })
      }
    )
  ] });
});
export {
  IconArmchair
};
