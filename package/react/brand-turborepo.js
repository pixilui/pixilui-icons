/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-turborepo{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-turborepo *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-turborepo .o{animation:pxi-brand-turborepo-o 1.2s}@keyframes pxi-brand-turborepo-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(372deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:rotate(357deg)}96%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-turborepo .c{animation:pxi-brand-turborepo-c 1.2s}@keyframes pxi-brand-turborepo-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.86);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-brand-turborepo .o{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-turborepo .c{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-turborepo path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-turborepo path{fill:#FF1E56}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandTurborepo = forwardRef(function IconBrandTurborepo2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-turborepo", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-turborepo ${className}` : "pxi pxi-brand-turborepo",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M11.992 5.497C8.408 5.497 5.494 8.413 5.494 12S8.409 18.503 11.992 18.503S18.491 15.587 18.491 12S15.576 5.497 11.993 5.497M11.993 15.366A3.364 3.364 0 0 1 8.629 12A3.364 3.364 0 1 1 15.355 12A3.364 3.364 0 0 1 11.992 15.366" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M12.537 4.428V2C17.811 2.283 22 6.652 22 12S17.811 21.717 12.537 22V19.572C16.468 19.291 19.58 16.004 19.58 12S16.468 4.709 12.537 4.428M6.261 16.966A7.567 7.567 0 0 1 4.428 12.545H2A9.975 9.975 0 0 0 4.543 18.684L6.259 16.966ZM11.447 22V19.572A7.542 7.542 0 0 1 7.029 17.737L5.312 19.456A9.958 9.958 0 0 0 11.446 22Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandTurborepo
};
