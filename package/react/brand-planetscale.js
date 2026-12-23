/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-planetscale{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-planetscale *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-planetscale .w{animation:pxi-brand-planetscale-w 1.1s}@keyframes pxi-brand-planetscale-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-2deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-planetscale .s{animation:pxi-brand-planetscale-s 1.1s}@keyframes pxi-brand-planetscale-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(1.4px,1.4px)}38%{transform:translate(1.4px,1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translate(-.4px,-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}}.pxi-brand-planetscale .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-planetscale path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandPlanetscale = forwardRef(function IconBrandPlanetscale2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-planetscale", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-planetscale ${className}` : "pxi pxi-brand-planetscale",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2 12C2 6.48 6.48 2 12 2C16.06 2 19.56 4.42 21.12 7.9L7.9 21.12A10 10 0 0 1 6.29 20.21L14.49 12H12L4.93 19.07A9.97 9.97 0 0 1 2 12" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 22L22 12C22 17.52 17.52 22 12 22" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandPlanetscale
};
