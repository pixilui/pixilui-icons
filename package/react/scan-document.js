/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-scan-document{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-scan-document *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scan-document .l{animation:pxi-scan-document-l .95s}@keyframes pxi-scan-document-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(-5.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(5.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:translateY(-.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scan-document .d{animation:pxi-scan-document-d .95s}@keyframes pxi-scan-document-d{0%,22%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconScanDocument = forwardRef(function IconScanDocument2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-scan-document", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-scan-document ${className}` : "pxi pxi-scan-document",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8" }),
          /* @__PURE__ */ jsx("path", { d: "M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8" }),
          /* @__PURE__ */ jsx("path", { d: "M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16" }),
          /* @__PURE__ */ jsx("path", { d: "M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M7.5 9A2.25 2.25 0 0 1 9.75 6.75L14.25 6.75A2.25 2.25 0 0 1 16.5 9L16.5 15A2.25 2.25 0 0 1 14.25 17.25L9.75 17.25A2.25 2.25 0 0 1 7.5 15Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3.5 12H20.5" })
        ]
      }
    )
  ] });
});
export {
  IconScanDocument
};
