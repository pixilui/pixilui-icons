/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ocr{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ocr *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ocr .t{animation:pxi-ocr-t 1.05s}@keyframes pxi-ocr-t{0%,10%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{stroke-dashoffset:-1;opacity:1}22.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}35%{opacity:1}74%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ocr .f{animation:pxi-ocr-f 1.05s}@keyframes pxi-ocr-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(.86)}64%{transform:scale(.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1.03)}96%{transform:none}}}.pxi-ocr [pathLength]{stroke-dasharray:1}.pxi-ocr .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconOcr = forwardRef(function IconOcr2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ocr", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ocr ${className}` : "pxi pxi-ocr",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16" }),
          /* @__PURE__ */ jsx("path", { className: "t", pathLength: "1", d: "M8 9.25V7.5H16V9.25M12 7.5V16.5M10.25 16.5H13.75" })
        ]
      }
    )
  ] });
});
export {
  IconOcr
};
