/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-code .p{animation:pxi-file-code-p .8s}@keyframes pxi-file-code-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(.7px) scale(1.01,.97)}40%{transform:translateY(.7px) scale(1.01,.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1.1px) rotate(2deg)}80%{transform:translateY(.2px) rotate(-.5deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-code .a{animation:pxi-file-code-a .8s}@keyframes pxi-file-code-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateX(2.4px) scale(.7)}38%{transform:translateX(2.4px) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-.9px) scale(1.05)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-code .b{animation:pxi-file-code-b .8s}@keyframes pxi-file-code-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateX(-2.4px) scale(.7)}38%{transform:translateX(-2.4px) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(.9px) scale(1.05)}80%{transform:none}}}.pxi-file-code .p{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileCode = forwardRef(function IconFileCode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-code", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-code ${className}` : "pxi pxi-file-code",
        children: /* @__PURE__ */ jsxs("g", { className: "p", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.9 12.25L7.73 14.55A0.5 0.5 0 0 0 7.73 15.24L9.9 17.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.1 12.25L16.27 14.55A0.5 0.5 0 0 1 16.27 15.24L14.1 17.5" })
        ] })
      }
    )
  ] });
});
export {
  IconFileCode
};
