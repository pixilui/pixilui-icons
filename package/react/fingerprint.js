/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-fingerprint{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fingerprint *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fingerprint .f{animation:pxi-fingerprint-f 1.05s}@keyframes pxi-fingerprint-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.86)}26%{transform:scale(.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.05)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fingerprint .l{animation:pxi-fingerprint-l .7s calc(var(--i)*110ms)}@keyframes pxi-fingerprint-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}}.pxi-fingerprint [pathLength]{stroke-dasharray:1}.pxi-fingerprint .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFingerprint = forwardRef(function IconFingerprint2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-fingerprint", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-fingerprint ${className}` : "pxi pxi-fingerprint",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M12 11.25C12 15 11.4 18 9.9 21" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M8.6 14.6C8.7 13.6 8.75 12.6 8.75 11.25A3.25 3.25 0 0 1 15.25 11.25C15.25 15 14.8 18.3 13.6 21.4" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "2" }, d: "M5.25 15.9C5.5 14.4 5.5 13 5.5 11.25A6.5 6.5 0 0 1 18.5 11.25C18.5 14.2 18.3 16.8 17.6 19.4" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "3" }, d: "M3.2 8.1A9.4 9.4 0 0 1 12 2.25A9.25 9.25 0 0 1 20.9 9" })
        ] })
      }
    )
  ] });
});
export {
  IconFingerprint
};
