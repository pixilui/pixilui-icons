/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-won{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-won *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-won .c{animation:pxi-won-c 1s}@keyframes pxi-won-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-1.6px) scale(.06,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(0) scale(1.06,1)}68%{transform:scale(.98)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-won .l{animation:pxi-won-l 1s}@keyframes pxi-won-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0,1)}48%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.2,1)}90%{transform:none}}}.pxi-won .c{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWon = forwardRef(function IconWon2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-won", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-won ${className}` : "pxi pxi-won",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M7.4 8L9.08 14.13A0.6 0.6 0 0 0 10.23 14.16L11.43 10.66A0.6 0.6 0 0 1 12.57 10.66L13.77 14.16A0.6 0.6 0 0 0 14.92 14.13L16.6 8" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6.5 11.25H17.5" })
        ] })
      }
    )
  ] });
});
export {
  IconWon
};
