/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-smartphone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-smartphone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smartphone .s{animation:pxi-smartphone-s .9s}@keyframes pxi-smartphone-s{0%{animation-timing-function:ease-in-out}6%{transform:translateX(-.8px) rotate(-5deg);animation-timing-function:ease-in-out}12%{transform:translateX(.8px) rotate(5deg);animation-timing-function:ease-in-out}18%{transform:translateX(-.7px) rotate(-4deg);animation-timing-function:ease-in-out}24%{transform:translateX(.6px) rotate(4deg);animation-timing-function:ease-in-out}30%{transform:translateX(-.3px) rotate(-2deg);animation-timing-function:ease-in-out}38%,46%{transform:none;animation-timing-function:ease-in-out}52%{transform:translateX(-.7px) rotate(-4deg);animation-timing-function:ease-in-out}58%{transform:translateX(.7px) rotate(4deg);animation-timing-function:ease-in-out}64%{transform:translateX(-.5px) rotate(-3deg);animation-timing-function:ease-in-out}70%{transform:translateX(.4px) rotate(2deg);animation-timing-function:ease-in-out}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smartphone .l{animation:pxi-smartphone-l .9s}@keyframes pxi-smartphone-l{0%,30%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:scale(1.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-smartphone .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSmartphone = forwardRef(function IconSmartphone2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-smartphone", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-smartphone ${className}` : "pxi pxi-smartphone",
        children: /* @__PURE__ */ jsxs("g", { className: "s", children: [
          /* @__PURE__ */ jsx("path", { d: "M5.5 6A4 4 0 0 1 9.5 2L14.5 2A4 4 0 0 1 18.5 6L18.5 18A4 4 0 0 1 14.5 22L9.5 22A4 4 0 0 1 5.5 18Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M10.75 18.75H13.25" })
        ] })
      }
    )
  ] });
});
export {
  IconSmartphone
};
