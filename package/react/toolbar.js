/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-toolbar{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-toolbar *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toolbar .t{animation:pxi-toolbar-t .6s calc(var(--i)*120ms)}@keyframes pxi-toolbar-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1px) scale(1.08,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-3.4px) rotate(170deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:translateY(.5px) rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toolbar .f{animation:pxi-toolbar-f 1s}@keyframes pxi-toolbar-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-.4px)}84%{transform:none}}}.pxi-toolbar .t{transform-box:fill-box}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconToolbar = forwardRef(function IconToolbar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-toolbar", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-toolbar ${className}` : "pxi pxi-toolbar",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M1.75 11.25A4.5 4.5 0 0 1 6.25 6.75L17.75 6.75A4.5 4.5 0 0 1 22.25 11.25L22.25 12.75A4.5 4.5 0 0 1 17.75 17.25L6.25 17.25A4.5 4.5 0 0 1 1.75 12.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "0" }, d: "M4.9 12a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "1" }, d: "M10.4 11.2A0.8 0.8 0 0 1 11.2 10.4L12.8 10.4A0.8 0.8 0 0 1 13.6 11.2L13.6 12.8A0.8 0.8 0 0 1 12.8 13.6L11.2 13.6A0.8 0.8 0 0 1 10.4 12.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "2" }, d: "M17.06 10.88A0.5 0.5 0 0 1 17.94 10.88L18.98 12.76A0.5 0.5 0 0 1 18.55 13.5L16.45 13.5A0.5 0.5 0 0 1 16.02 12.76Z" })
        ]
      }
    )
  ] });
});
export {
  IconToolbar
};
