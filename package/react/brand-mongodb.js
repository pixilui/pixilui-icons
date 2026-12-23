/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-mongodb{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-mongodb *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-mongodb .w{animation:pxi-brand-mongodb-w 1.25s}@keyframes pxi-brand-mongodb-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(-1deg)}98%{transform:none}}}.pxi-brand-mongodb .w{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-mongodb path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-mongodb path{fill:#47A248}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandMongodb = forwardRef(function IconBrandMongodb2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-mongodb", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-mongodb ${className}` : "pxi pxi-brand-mongodb",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M16.33 9.96C15.27 5.31 12.78 3.78 12.52 3.2C12.28 2.87 12.08 2.4 11.9 2C11.87 2.41 11.86 2.57 11.47 2.99C10.87 3.46 7.77 6.05 7.52 11.34C7.28 16.26 11.08 19.2 11.59 19.57L11.65 19.62A61.67 61.67 0 0 1 11.93 22H12.33A24.17 24.17 0 0 1 12.75 19.44C13.1 19.2 13.25 19.06 13.46 18.86A9.45 9.45 0 0 0 16.49 11.81C16.5 11.13 16.41 10.43 16.33 9.96M11.88 16.79S11.88 9.88 12.11 9.88C12.29 9.88 12.52 18.8 12.52 18.8C12.2 18.76 11.88 17.33 11.88 16.79" })
      }
    )
  ] });
});
export {
  IconBrandMongodb
};
