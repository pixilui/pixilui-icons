/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-security-camera{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-security-camera *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-security-camera .c{animation:pxi-security-camera-c 1s}@keyframes pxi-security-camera-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-15deg)}34%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(9deg)}70%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-security-camera .l{animation:pxi-security-camera-l 1s}@keyframes pxi-security-camera-l{0%,64%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(.5px,.5px)}80%{transform:none}100%{transform:none}}}.pxi-security-camera .c{transform-box:view-box;transform-origin:8.25px 10.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSecurityCamera = forwardRef(function IconSecurityCamera2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-security-camera", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-security-camera ${className}` : "pxi pxi-security-camera",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.11 4.27A1.6 1.6 0 0 1 6.12 3.24L20.24 7.76A1.4 1.4 0 0 1 21.13 9.55L20.05 12.71A1.4 1.4 0 0 1 18.3 13.58L4.23 9.09A1.6 1.6 0 0 1 3.2 7.07Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M17.25 13.4L16.5 15.6A1 1 0 0 1 15.2 16.2L12.75 15.4" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M8.25 10.5L6.9 14.6A2.75 2.75 0 0 1 4.3 16.5H2.5M2.5 13V20" })
        ]
      }
    )
  ] });
});
export {
  IconSecurityCamera
};
