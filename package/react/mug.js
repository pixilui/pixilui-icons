/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mug{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mug *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mug .m{animation:pxi-mug-m 1s}@keyframes pxi-mug-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1.8px) rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(-1.2px) rotate(9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(.5px) rotate(0deg) scale(1.05,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mug .h{animation:pxi-mug-h 1s}@keyframes pxi-mug-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(1.35)}44%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.25)}80%{transform:none}}}.pxi-mug .m{transform-box:view-box;transform-origin:10px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMug = forwardRef(function IconMug2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mug", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mug ${className}` : "pxi pxi-mug",
        children: /* @__PURE__ */ jsxs("g", { className: "m", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.5 5.5H16.5V15.5A4.5 4.5 0 0 1 12 20H8A4.5 4.5 0 0 1 3.5 15.5ZM16.5 8H18A3 3 0 0 1 21 11V12A3 3 0 0 1 18 15H16.5" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M10 14.98C9.52 14.98 7 13.3 7 11.62C7 10.6 7.72 9.94 8.5 9.94C9.16 9.94 9.7 10.3 10 10.9C10.3 10.3 10.84 9.94 11.5 9.94C12.28 9.94 13 10.6 13 11.62C13 13.3 10.48 14.98 10 14.98Z" })
        ] })
      }
    )
  ] });
});
export {
  IconMug
};
