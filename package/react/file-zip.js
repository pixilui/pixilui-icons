/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-zip{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-zip *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-zip .u{animation:pxi-file-zip-u .9s}@keyframes pxi-file-zip-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(-9px) scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(1.1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-zip .z{animation:pxi-file-zip-z .9s}@keyframes pxi-file-zip-z{0%,16%{transform:none;animation-timing-function:steps(1)}22%{transform:scale(0);animation-timing-function:steps(1)}62%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-zip .y{animation:pxi-file-zip-y .9s}@keyframes pxi-file-zip-y{0%,20%{transform:none;animation-timing-function:steps(1)}27%{transform:scale(0);animation-timing-function:steps(1)}56%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-zip .x{animation:pxi-file-zip-x .9s}@keyframes pxi-file-zip-x{0%,25%{transform:none;animation-timing-function:steps(1)}32%{transform:scale(0);animation-timing-function:steps(1)}49%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}61%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileZip = forwardRef(function IconFileZip2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-zip", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-zip ${className}` : "pxi pxi-file-zip",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25ZM13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M9 4.1V5.4" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M9 7.3V8.6" }),
          /* @__PURE__ */ jsx("path", { className: "z", d: "M9 10.5V11.8" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M7.4 15.3A1.4 1.4 0 0 1 8.8 13.9L9.2 13.9A1.4 1.4 0 0 1 10.6 15.3L10.6 16.6A1.4 1.4 0 0 1 9.2 18L8.8 18A1.4 1.4 0 0 1 7.4 16.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconFileZip
};
