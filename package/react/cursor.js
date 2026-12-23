/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cursor{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cursor *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cursor .c{animation:pxi-cursor-c .85s}@keyframes pxi-cursor-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(4px,3px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translate(-.8px,-.6px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(-.8px,-.6px) scale(.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.05)}90%{transform:scale(.99)}}}.pxi-cursor .c{transform-box:view-box;transform-origin:2.5px 2.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCursor = forwardRef(function IconCursor2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cursor", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cursor ${className}` : "pxi pxi-cursor",
        children: /* @__PURE__ */ jsx("path", { className: "c", d: "M4.06 6.88A2.2 2.2 0 0 1 6.88 4.06L18.74 8.3A1.9 1.9 0 0 1 18.87 11.83L14.46 13.8A1.3 1.3 0 0 0 13.8 14.46L11.83 18.87A1.9 1.9 0 0 1 8.3 18.74Z" })
      }
    )
  ] });
});
export {
  IconCursor
};
