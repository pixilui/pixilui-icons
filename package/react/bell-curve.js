/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bell-curve{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bell-curve *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bell-curve .c{animation:pxi-bell-curve-c 1s}@keyframes pxi-bell-curve-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,.08)}32%{transform:scale(1,.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(.9,1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:scale(1.04,.95)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bell-curve .m{animation:pxi-bell-curve-m 1s}@keyframes pxi-bell-curve-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1,0)}40%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1,1.12)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bell-curve .b{animation:pxi-bell-curve-b 1s}@keyframes pxi-bell-curve-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(.92,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-bell-curve .c{transform-box:view-box;transform-origin:12px 18px}.pxi-bell-curve .m{transform-box:view-box;transform-origin:12px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBellCurve = forwardRef(function IconBellCurve2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bell-curve", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bell-curve ${className}` : "pxi pxi-bell-curve",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2.5 18C7.5 18 8 5 12 5C16 5 16.5 18 21.5 18" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.5 21H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M12 9V18" })
        ]
      }
    )
  ] });
});
export {
  IconBellCurve
};
