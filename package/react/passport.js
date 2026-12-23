/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-passport{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-passport *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-passport .c{animation:pxi-passport-c 1.05s}@keyframes pxi-passport-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:skewY(-8deg) scale(.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:skewY(1deg) scale(1.06,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-passport .m{animation:pxi-passport-m 1.05s}@keyframes pxi-passport-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1.45,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:scale(1.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-passport .c{transform-box:view-box;transform-origin:4.25px 12px}.pxi-passport .m{transform-box:view-box;transform-origin:12px 10px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPassport = forwardRef(function IconPassport2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-passport", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-passport ${className}` : "pxi pxi-passport",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 6.5A4 4 0 0 1 8.25 2.5L15.75 2.5A4 4 0 0 1 19.75 6.5L19.75 17.5A4 4 0 0 1 15.75 21.5L8.25 21.5A4 4 0 0 1 4.25 17.5Z" }),
          /* @__PURE__ */ jsx("path", { d: "M9 17.75H15" }),
          /* @__PURE__ */ jsx("path", { d: "M7.5 9.75a4.5 4.5 0 1 1 9 0a4.5 4.5 0 1 1 -9 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M10.1 9.75A1.9 4.5 0 1 1 13.9 9.75A1.9 4.5 0 1 1 10.1 9.75Z" }),
          /* @__PURE__ */ jsx("path", { d: "M7.5 9.75H16.5" })
        ] })
      }
    )
  ] });
});
export {
  IconPassport
};
