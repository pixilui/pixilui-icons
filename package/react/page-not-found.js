/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-page-not-found{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-page-not-found *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-page-not-found .d{animation:pxi-page-not-found-d 1.1s}@keyframes pxi-page-not-found-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-page-not-found .x{animation:pxi-page-not-found-x 1.1s}@keyframes pxi-page-not-found-x{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1px) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-page-not-found .m{animation:pxi-page-not-found-m 1.1s}@keyframes pxi-page-not-found-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.6,.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(1.1,1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}}.pxi-page-not-found .d{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPageNotFound = forwardRef(function IconPageNotFound2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-page-not-found", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-page-not-found ${className}` : "pxi pxi-page-not-found",
        children: /* @__PURE__ */ jsxs("g", { className: "d", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 6.5A4.25 4.25 0 0 1 8.5 2.25L13 2.25A1.2 1.2 0 0 1 13.85 2.6L19.4 8.15A1.2 1.2 0 0 1 19.75 9L19.75 17.5A4.25 4.25 0 0 1 15.5 21.75L8.5 21.75A4.25 4.25 0 0 1 4.25 17.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M8.6 11.25L10.1 12.75M10.1 11.25L8.6 12.75M13.9 11.25L15.4 12.75M15.4 11.25L13.9 12.75" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M9.75 17.75C10.8 16.6 13.2 16.6 14.25 17.75" })
        ] })
      }
    )
  ] });
});
export {
  IconPageNotFound
};
