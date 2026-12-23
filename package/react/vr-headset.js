/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-vr-headset{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-vr-headset *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vr-headset .v{animation:pxi-vr-headset-v 1.1s}@keyframes pxi-vr-headset-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translate(-2px,-1.4px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translate(2px,-.6px) rotate(13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(1px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vr-headset .e{animation:pxi-vr-headset-e 1.1s}@keyframes pxi-vr-headset-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(1.8px)}52%{transform:translateX(1.8px) scale(1,.1)}58%{transform:translateX(1.8px) scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVrHeadset = forwardRef(function IconVrHeadset2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-vr-headset", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-vr-headset ${className}` : "pxi pxi-vr-headset",
        children: /* @__PURE__ */ jsxs("g", { className: "v", children: [
          /* @__PURE__ */ jsx("path", { d: "M6.25 6H17.75A4.25 4.25 0 0 1 22 10.25V14A4.25 4.25 0 0 1 17.75 18.25H16.5A3 3 0 0 1 14.2 17.1L13.2 15.8A1.55 1.55 0 0 0 10.8 15.8L9.8 17.1A3 3 0 0 1 7.5 18.25H6.25A4.25 4.25 0 0 1 2 14V10.25A4.25 4.25 0 0 1 6.25 6Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M6.75 11V12.5M17.25 11V12.5" })
        ] })
      }
    )
  ] });
});
export {
  IconVrHeadset
};
