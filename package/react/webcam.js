/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-webcam{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-webcam *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-webcam .l{animation:pxi-webcam-l 1.05s}@keyframes pxi-webcam-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-3.4px) scale(.8,1)}30%{transform:translateX(-3.4px) scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(3.4px) scale(.8,1)}60%{transform:translateX(3.4px) scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-webcam .c{animation:pxi-webcam-c 1.05s}@keyframes pxi-webcam-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(-2deg)}94%{transform:none}}}.pxi-webcam .c{transform-box:view-box;transform-origin:12px 16.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWebcam = forwardRef(function IconWebcam2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-webcam", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-webcam ${className}` : "pxi pxi-webcam",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M5 9.75a7 7 0 1 1 14 0a7 7 0 1 1 -14 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M9.4 9.75a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M12 16.75V18.5M7.25 21.25A4.75 2.75 0 0 1 16.75 21.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconWebcam
};
