/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-photos{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-photos *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-photos .f{animation:pxi-photos-f .95s}@keyframes pxi-photos-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-4px,4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(1px,-1px) rotate(5deg)}76%{transform:rotate(-1deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-photos .b{animation:pxi-photos-b .95s}@keyframes pxi-photos-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(3.4px,-3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(-1px,1px)}76%{transform:none}}}.pxi-photos .f{transform-box:view-box;transform-origin:14px 9.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPhotos = forwardRef(function IconPhotos2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-photos", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-photos ${className}` : "pxi pxi-photos",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.75 7A4.25 4.25 0 0 0 2.75 11.2V17A4.25 4.25 0 0 0 7 21.25H13A4.25 4.25 0 0 0 17 18.5" }),
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M6.75 6.75A4 4 0 0 1 10.75 2.75L17.25 2.75A4 4 0 0 1 21.25 6.75L21.25 12.75A4 4 0 0 1 17.25 16.75L10.75 16.75A4 4 0 0 1 6.75 12.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7 15.1L10.35 11.75A1.2 1.2 0 0 1 12.05 11.75L16.8 16.5" }),
            /* @__PURE__ */ jsx("path", { d: "M15.3 7.4a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconPhotos
};
