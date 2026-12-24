/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-deploy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-deploy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-deploy .r{animation:pxi-deploy-r .95s}@keyframes pxi-deploy-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translate(-1.2px,1.2px) scale(.96);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translate(2.2px,-2.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translate(-.5px,.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-deploy .f{animation:pxi-deploy-f .95s}@keyframes pxi-deploy-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.15,1.15);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(-4.5px,4.5px) scale(.5);opacity:0}37%{transform:scale(0);opacity:0}48%{transform:scale(0);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(.1);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-deploy .f{transform-box:view-box;transform-origin:7.8px 16.2px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDeploy = forwardRef(function IconDeploy2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-deploy", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-deploy ${className}` : "pxi pxi-deploy",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M10.85 7.5C13.18 5.16 16.01 4.03 18.91 3.96A1.1 1.1 0 0 1 20.04 5.09C19.97 7.99 18.84 10.82 16.5 13.15L13.85 15.81A1.5 1.5 0 0 1 11.73 15.81L8.19 12.27A1.5 1.5 0 0 1 8.19 10.15Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10.67 7.67C8.44 6.79 6.04 7.21 4.23 9.02L3.53 9.72" }),
            /* @__PURE__ */ jsx("path", { d: "M16.33 13.33C17.21 15.56 16.79 17.96 14.98 19.77L14.28 20.47" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.89 21.11C2.71 18.74 3.14 17.18 4.13 16.19A2.6 2.6 0 0 1 7.81 19.87C6.82 20.86 5.26 21.29 2.89 21.11Z" })
        ]
      }
    )
  ] });
});
export {
  IconDeploy
};
