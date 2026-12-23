/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-binder{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-binder *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-binder .r{animation:pxi-binder-r .56s calc(var(--i)*80ms)}@keyframes pxi-binder-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateX(-.3px)}100%{transform:translateX(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-binder .c{animation:pxi-binder-c .95s}@keyframes pxi-binder-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:skewY(-4deg) scale(.8,1)}30%{transform:skewY(-4deg) scale(.8,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:skewY(1deg) scale(1.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:none}}}.pxi-binder .c{transform-box:view-box;transform-origin:4px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBinder = forwardRef(function IconBinder2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-binder", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-binder ${className}` : "pxi pxi-binder",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M4 6.75A4 4 0 0 1 8 2.75L16.5 2.75A4 4 0 0 1 20.5 6.75L20.5 17.25A4 4 0 0 1 16.5 21.25L8 21.25A4 4 0 0 1 4 17.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "s", d: "M9 2.75V21.25" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M13 8H16.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "0" }, d: "M2.25 7.5H5.5" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "1" }, d: "M2.25 12H5.5" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "2" }, d: "M2.25 16.5H5.5" })
        ]
      }
    )
  ] });
});
export {
  IconBinder
};
