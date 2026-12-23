/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-miro{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-miro *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-miro .w{animation:pxi-brand-miro-w 1.1s}@keyframes pxi-brand-miro-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:skewX(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:skewX(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:skewX(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-brand-miro .w{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-miro path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandMiro = forwardRef(function IconBrandMiro2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-miro", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-miro ${className}` : "pxi pxi-brand-miro",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M16.49 2H13.58L16.17 6.01L10.7 2H7.79L10.38 7.25L4.91 2H2L4.54 8.78L2 22H4.91L10.38 7.82L7.79 22H10.7L16.17 6.58L13.58 22H16.49L22 5.06Z" })
      }
    )
  ] });
});
export {
  IconBrandMiro
};
