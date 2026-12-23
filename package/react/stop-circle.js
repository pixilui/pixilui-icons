/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-stop-circle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stop-circle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stop-circle .t{animation:pxi-stop-circle-t .85s}@keyframes pxi-stop-circle-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:rotate(-90deg) scale(.45);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(8deg) scale(1.25);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(-2deg) scale(.95)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stop-circle .r{animation:pxi-stop-circle-r .85s}@keyframes pxi-stop-circle-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.92)}30%{transform:scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.06)}76%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStopCircle = forwardRef(function IconStopCircle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-stop-circle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-stop-circle ${className}` : "pxi pxi-stop-circle",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M8.75 10.45A1.7 1.7 0 0 1 10.45 8.75L13.55 8.75A1.7 1.7 0 0 1 15.25 10.45L15.25 13.55A1.7 1.7 0 0 1 13.55 15.25L10.45 15.25A1.7 1.7 0 0 1 8.75 13.55Z" })
        ]
      }
    )
  ] });
});
export {
  IconStopCircle
};
