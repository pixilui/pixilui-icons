/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-paw{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-paw *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paw .p{animation:pxi-paw-p .95s}@keyframes pxi-paw-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.76)}28%{transform:scale(.76);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.15)}68%{transform:scale(.97)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paw .t{animation:pxi-paw-t .56s calc(var(--i)*80ms)}@keyframes pxi-paw-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(3px) scale(.4)}34%{transform:translateY(3px) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.8px) scale(1.4)}100%{transform:translateY(0) scale(1)}}}.pxi-paw .p{transform-box:view-box;transform-origin:12px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPaw = forwardRef(function IconPaw2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-paw", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-paw ${className}` : "pxi pxi-paw",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M12 11.75C9.4 11.75 6.75 14.6 6.75 17.4A2.9 2.9 0 0 0 9.65 20.3C10.6 20.3 11.2 19.9 12 19.9C12.8 19.9 13.4 20.3 14.35 20.3A2.9 2.9 0 0 0 17.25 17.4C17.25 14.6 14.6 11.75 12 11.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "0" }, d: "M2.65 11.5A1.6 2.1 0 1 1 5.85 11.5A1.6 2.1 0 1 1 2.65 11.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "1" }, d: "M7.3 6A1.6 2.1 0 1 1 10.5 6A1.6 2.1 0 1 1 7.3 6Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "2" }, d: "M13.5 6A1.6 2.1 0 1 1 16.7 6A1.6 2.1 0 1 1 13.5 6Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "3" }, d: "M18.15 11.5A1.6 2.1 0 1 1 21.35 11.5A1.6 2.1 0 1 1 18.15 11.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconPaw
};
