/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-export{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-export *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-export .a{animation:pxi-file-export-a .9s}@keyframes pxi-file-export-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-3px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(7px);opacity:0}35%{transform:translateX(-6px) scale(.3,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateX(2px)}84%{transform:translateX(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-export .p{animation:pxi-file-export-p .9s}@keyframes pxi-file-export-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-.6px) skewX(5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(1px) skewX(-11deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:skewX(5deg)}74%{transform:skewX(-2deg)}90%{transform:none}}}.pxi-file-export .p{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileExport = forwardRef(function IconFileExport2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-export", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-export ${className}` : "pxi pxi-file-export",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M19.75 11L19.75 9.5A1.2 1.2 0 0 0 19.4 8.65L13.6 2.85A1.2 1.2 0 0 0 12.75 2.5L8.5 2.5A4.25 4.25 0 0 0 4.25 6.75L4.25 17.25A4.25 4.25 0 0 0 8.5 21.5L17.25 21.5A2.5 2.5 0 0 0 19.75 19L19.75 19M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M10 15L21.5 15M19.25 12.25L21.36 14.36A0.9 0.9 0 0 1 21.36 15.64L19.25 17.75" })
        ]
      }
    )
  ] });
});
export {
  IconFileExport
};
