/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-do-not-disturb{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-do-not-disturb *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-do-not-disturb .h{animation:pxi-do-not-disturb-h 1.2s}@keyframes pxi-do-not-disturb-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(19deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-do-not-disturb .m{animation:pxi-do-not-disturb-m 1.2s}@keyframes pxi-do-not-disturb-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.5,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1.12,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:none}}}.pxi-do-not-disturb .h{transform-box:view-box;transform-origin:12px 7.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDoNotDisturb = forwardRef(function IconDoNotDisturb2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-do-not-disturb", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-do-not-disturb ${className}` : "pxi pxi-do-not-disturb",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M6 6.25A4.5 4.5 0 0 1 10.5 1.75L13.5 1.75A4.5 4.5 0 0 1 18 6.25L18 19.25A3 3 0 0 1 15 22.25L9 22.25A3 3 0 0 1 6 19.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M9.4 7.25a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M9.5 15.75H14.5" })
        ] })
      }
    )
  ] });
});
export {
  IconDoNotDisturb
};
