/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-motorcycle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-motorcycle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-motorcycle .b{animation:pxi-motorcycle-b 1.1s}@keyframes pxi-motorcycle-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translate(-1px,.4px) rotate(4deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:rotate(-27deg);animation-timing-function:ease-in-out}42%{transform:rotate(-23deg);animation-timing-function:ease-in-out}50%{transform:rotate(-27deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(-1.5deg)}92%{transform:none}}}.pxi-motorcycle .b{transform-box:view-box;transform-origin:5.5px 19.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMotorcycle = forwardRef(function IconMotorcycle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-motorcycle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-motorcycle ${className}` : "pxi pxi-motorcycle",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M2 16.25a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M15 16.25a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M5.5 16.25L8.25 11.25H13L15.75 8L18.5 16.25M13.25 5.75H15L15.75 8M4 9.75H7.5L8.25 11.25M8.25 11.25L10 16.25H14L15.75 12" })
        ] })
      }
    )
  ] });
});
export {
  IconMotorcycle
};
