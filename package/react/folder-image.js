/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-image{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-image *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-image .s{animation:pxi-folder-image-s 1.05s}@keyframes pxi-folder-image-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translate(4px,7px);opacity:0}19%,28%{transform:translate(-10px,6px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{opacity:1}56%{transform:translate(-5px,-1.6px) scale(1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translate(.4px,-.3px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-image .h{animation:pxi-folder-image-h 1.05s}@keyframes pxi-folder-image-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(3.4px) scale(1,.4)}28%{transform:translateY(3.4px) scale(1,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-.6px) scale(1,1.2)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-image .f{animation:pxi-folder-image-f 1.05s}@keyframes pxi-folder-image-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.04,.94)}28%{transform:scale(1.04,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.99,1.02)}74%{transform:none}}}.pxi-folder-image .h{transform-box:view-box;transform-origin:12px 18.5px}.pxi-folder-image .f{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderImage = forwardRef(function IconFolderImage2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-image", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-image ${className}` : "pxi pxi-folder-image",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M3 18.4L7.44 14.47A1.2 1.2 0 0 1 8.99 14.44L11.67 16.61A1.2 1.2 0 0 0 13.15 16.62L14.73 15.42A1.2 1.2 0 0 1 16.11 15.36L21.1 18.6" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M14.7 11.2a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconFolderImage
};
