/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-hubspot{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-hubspot *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-hubspot .w{animation:pxi-brand-hubspot-w 1.2s}@keyframes pxi-brand-hubspot-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}96%{transform:none}}}.pxi-brand-hubspot .w{transform-box:view-box;transform-origin:15.9px 14.7px}.pxi-brand-hubspot path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-hubspot path{fill:#FF7A59}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandHubspot = forwardRef(function IconBrandHubspot2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-hubspot", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-hubspot ${className}` : "pxi pxi-brand-hubspot",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M17.14 8.61V6.24A1.83 1.83 0 0 0 18.19 4.59V4.53A1.83 1.83 0 0 0 16.37 2.7H16.31A1.83 1.83 0 0 0 14.48 4.53V4.59A1.83 1.83 0 0 0 15.53 6.23L15.54 6.24V8.61A5.17 5.17 0 0 0 13.06 9.71L13.07 9.7L6.55 4.62A2.08 2.08 0 1 0 5.58 5.88L5.57 5.88L11.99 10.88A5.17 5.17 0 0 0 11.12 13.75A5.17 5.17 0 0 0 12.08 16.76L12.07 16.74L10.12 18.69A1.67 1.67 0 0 0 9.63 18.61H9.63A1.69 1.69 0 1 0 11.32 20.31A1.67 1.67 0 0 0 11.24 19.81L11.25 19.82L13.18 17.89A5.21 5.21 0 1 0 17.16 8.61L17.13 8.61ZM16.33 16.42A2.67 2.67 0 1 1 19.01 13.75V13.75A2.67 2.67 0 0 1 16.34 16.42Z" })
      }
    )
  ] });
});
export {
  IconBrandHubspot
};
