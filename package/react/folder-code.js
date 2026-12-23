/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-code .a{animation:pxi-folder-code-a .9s}@keyframes pxi-folder-code-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(3.4px) scale(.4)}32%{transform:translateX(3.4px) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(-2px) scale(1.15)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-code .b{animation:pxi-folder-code-b .9s}@keyframes pxi-folder-code-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(-3.4px) scale(.4)}32%{transform:translateX(-3.4px) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(2px) scale(1.15)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-code .f{animation:pxi-folder-code-f .9s}@keyframes pxi-folder-code-f{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.84,1.04)}32%{transform:scale(.84,1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.08,.97)}74%{transform:none}}}.pxi-folder-code .f{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderCode = forwardRef(function IconFolderCode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-code", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-code ${className}` : "pxi pxi-folder-code",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.75 11L7.44 13.35A0.5 0.5 0 0 0 7.44 14.05L9.75 16.4" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.25 11L16.56 13.35A0.5 0.5 0 0 1 16.56 14.05L14.25 16.4" })
        ]
      }
    )
  ] });
});
export {
  IconFolderCode
};
