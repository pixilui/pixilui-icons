/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-image{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-image *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-image .s{animation:pxi-file-image-s .9s}@keyframes pxi-file-image-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translate(-1.5px,7px) scale(.4);opacity:0}19%,40%{transform:translate(4px,6px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}74%{transform:translate(-.2px,-.7px) scale(1.15)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-image .h{animation:pxi-file-image-h .9s}@keyframes pxi-file-image-h{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-image .f{animation:pxi-file-image-f .9s}@keyframes pxi-file-image-f{0%,56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.1)}90%{transform:none}}}.pxi-file-image [pathLength]{stroke-dasharray:1}.pxi-file-image .f{transform-box:view-box;transform-origin:13.25px 9px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileImage = forwardRef(function IconFileImage2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-image", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-image ${className}` : "pxi pxi-file-image",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "h", pathLength: "1", d: "M4.5 19.25L8.46 15.5A1.2 1.2 0 0 1 10.07 15.47L11.77 16.96A1.2 1.2 0 0 0 13.28 17.02L14.24 16.31A1.2 1.2 0 0 1 15.72 16.35L19.5 19.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M7.75 9.25a1.25 1.25 0 1 1 2.5 0a1.25 1.25 0 1 1 -2.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconFileImage
};
