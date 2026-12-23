/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-footer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-footer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-footer .f{animation:pxi-footer-f 1.1s}@keyframes pxi-footer-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(7px);opacity:0}32%{transform:translateY(8px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}62%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-footer .a{animation:pxi-footer-a 1.1s}@keyframes pxi-footer-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(9px)}32%{transform:translateY(9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.8px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-footer .b{animation:pxi-footer-b 1.1s}@keyframes pxi-footer-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(9px)}32%{transform:translateY(9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-.8px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-footer .c{animation:pxi-footer-c 1.1s}@keyframes pxi-footer-c{0%,48%{transform:scale(1,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1,1.2)}92%{transform:none}}}.pxi-footer .c{transform-box:view-box;transform-origin:12px 15.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFooter = forwardRef(function IconFooter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-footer", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-footer ${className}` : "pxi pxi-footer",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5 3H19" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5 7.5H14.5" }),
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 15.25A3.5 3.5 0 0 1 5.75 11.75L18.25 11.75A3.5 3.5 0 0 1 21.75 15.25L21.75 17.25A4.5 4.5 0 0 1 17.25 21.75L6.75 21.75A4.5 4.5 0 0 1 2.25 17.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "c", d: "M7 15.5V18M12 15.5V18M17 15.5V18" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconFooter
};
