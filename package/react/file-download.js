/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-download{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-download *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-download .a{animation:pxi-file-download-a .8s}@keyframes pxi-file-download-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-1px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(5px);opacity:0}33%{transform:translateY(-3.4px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{opacity:1}56%{transform:translateY(1px) scale(1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-download .p{animation:pxi-file-download-p .8s}@keyframes pxi-file-download-p{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(1px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-.2px)}}}.pxi-file-download .p{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileDownload = forwardRef(function IconFileDownload2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-download", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-download ${className}` : "pxi pxi-file-download",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "p", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 11.5L12 17.6M9.4 15.4L11.51 17.51A0.7 0.7 0 0 0 12.49 17.51L14.6 15.4" })
        ]
      }
    )
  ] });
});
export {
  IconFileDownload
};
