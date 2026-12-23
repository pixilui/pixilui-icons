/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-style-transfer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-style-transfer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-style-transfer .m{animation:pxi-style-transfer-m 1.1s}@keyframes pxi-style-transfer-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-7.4px)}38%{transform:translateX(-7.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(1px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-style-transfer .b{animation:pxi-style-transfer-b 1.1s}@keyframes pxi-style-transfer-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1,-1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(1,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1,-.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-style-transfer .a{animation:pxi-style-transfer-a 1.1s}@keyframes pxi-style-transfer-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.12,1)}38%{transform:scale(.12,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.08,1)}86%{transform:none}}}.pxi-style-transfer .a{transform-box:view-box;transform-origin:3px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStyleTransfer = forwardRef(function IconStyleTransfer2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-style-transfer", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-style-transfer ${className}` : "pxi pxi-style-transfer",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M12 3V21" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 9.75H12M3 14.5H12" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 9C13.5 6.9 15 6.9 16.5 9C18 11.1 19.5 11.1 21 9M12 15C13.5 12.9 15 12.9 16.5 15C18 17.1 19.5 17.1 21 15" })
        ]
      }
    )
  ] });
});
export {
  IconStyleTransfer
};
