/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-railway{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-railway *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-railway .t{animation:pxi-brand-railway-t 1s}@keyframes pxi-brand-railway-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateX(-2.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateX(.5px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-railway .w{animation:pxi-brand-railway-w 1s}@keyframes pxi-brand-railway-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:none}}}.pxi-brand-railway .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-railway path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandRailway = forwardRef(function IconBrandRailway2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-railway", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-railway ${className}` : "pxi pxi-brand-railway",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M2.09 10.56A10.83 10.83 0 0 0 2 11.57H17.19A1.92 1.92 0 0 0 17 11.28C14.4 7.92 13 8.21 11 8.13C10.34 8.1 9.89 8.09 7.23 8.09C5.81 8.09 4.27 8.09 2.77 8.1C2.57 8.62 2.39 9.13 2.3 9.54H10.08V10.56H2.09ZM17.31 12.58H2.01Q2.03 12.99 2.09 13.38H16.21C16.84 13.38 17.2 13.02 17.31 12.58Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.88 16.15S5.22 21.9 11.99 22C16.03 22 19.51 19.6 21.09 16.15H2.88ZM11.99 2C8.25 2 4.99 4.05 3.28 7.09L7.23 7.09V7.08C10.33 7.08 10.44 7.1 11.04 7.12L11.42 7.14C12.72 7.18 14.32 7.32 15.58 8.27C16.27 8.79 17.25 9.93 17.84 10.74C18.39 11.5 18.54 12.36 18.17 13.19C17.83 13.95 17.1 14.4 16.21 14.4H2.33S2.41 14.75 2.53 15.14H21.49A10 10 0 0 0 22 12C22 6.48 17.52 2 11.99 2" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandRailway
};
