/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-notebook{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-notebook *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-notebook .c{animation:pxi-notebook-c .85s}@keyframes pxi-notebook-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:skewY(-7deg) scale(.62,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:skewY(1.5deg) scale(1.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(.99,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-notebook .r{animation:pxi-notebook-r .85s calc(var(--i)*40ms)}@keyframes pxi-notebook-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-.7px) rotate(-10deg)}40%{transform:translateX(-.7px) rotate(-10deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(.4px) rotate(3deg)}80%{transform:none}}}.pxi-notebook .c{transform-box:view-box;transform-origin:4.75px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNotebook = forwardRef(function IconNotebook2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-notebook", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-notebook ${className}` : "pxi pxi-notebook",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.75 6.5A4 4 0 0 1 8.75 2.5L16.25 2.5A4 4 0 0 1 20.25 6.5L20.25 17.5A4 4 0 0 1 16.25 21.5L8.75 21.5A4 4 0 0 1 4.75 17.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M11 7.5H16" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "0" }, d: "M2.75 7.25L6.5 7.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "1" }, d: "M2.75 12L6.5 12" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "2" }, d: "M2.75 16.75L6.5 16.75" })
        ]
      }
    )
  ] });
});
export {
  IconNotebook
};
