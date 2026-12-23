/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-photo-restore{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-photo-restore *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-photo-restore .a{animation:pxi-photo-restore-a 1.05s}@keyframes pxi-photo-restore-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-1.6px,.4px) rotate(-9deg)}38%{transform:translate(-1.6px,.4px) rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(1px) rotate(1deg)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-photo-restore .b{animation:pxi-photo-restore-b 1.05s}@keyframes pxi-photo-restore-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(1.6px,.4px) rotate(9deg)}38%{transform:translate(1.6px,.4px) rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(-1px) rotate(-1deg)}80%{transform:none}}}.pxi-photo-restore .a{transform-box:view-box;transform-origin:6px 21px}.pxi-photo-restore .b{transform-box:view-box;transform-origin:18px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPhotoRestore = forwardRef(function IconPhotoRestore2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-photo-restore", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-photo-restore ${className}` : "pxi pxi-photo-restore",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M11.25 3H8A5 5 0 0 0 3 8V16A5 5 0 0 0 8 21H10.25" }),
            /* @__PURE__ */ jsx("path", { d: "M11.25 3L13.5 7.5L9.75 12L12.75 16.5L10.25 21" }),
            /* @__PURE__ */ jsx("path", { d: "M6.8 8a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.1 8L7.11 8" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M14.5 3H16A5 5 0 0 1 21 8V16A5 5 0 0 1 16 21H13.75" }),
            /* @__PURE__ */ jsx("path", { d: "M16 15L18.25 12.75L20.9 15.2" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconPhotoRestore
};
