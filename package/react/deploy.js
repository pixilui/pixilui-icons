/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-deploy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-deploy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-deploy .r{animation:pxi-deploy-r .85s}@keyframes pxi-deploy-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(-1.4px,1.4px) scale(.95);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(10px,-10px);opacity:0}41%{transform:translate(-9px,9px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translate(.8px,-.8px);opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-deploy .f{animation:pxi-deploy-f .85s calc(var(--i)*45ms)}@keyframes pxi-deploy-f{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{stroke-dashoffset:-1;opacity:0}62%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{opacity:1}to{stroke-dashoffset:0}}}.pxi-deploy [pathLength]{stroke-dasharray:1}`;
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
            /* @__PURE__ */ jsx("path", { d: "M7.86 11.75C10.44 7.9 14.76 4.86 19.35 4.65C19.14 9.24 16.1 13.56 12.25 16.14Z" }),
            /* @__PURE__ */ jsx("path", { d: "M13.24 8.43A1.65 1.65 0 1 1 15.57 10.76A1.65 1.65 0 1 1 13.24 8.43Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10.69 8.43L6.98 8.54A1.6 1.6 0 0 0 5.78 9.17L3.51 12.14L7.83 11.93M15.57 13.31L15.46 17.02A1.6 1.6 0 0 1 14.83 18.22L11.86 20.49L12.07 16.17" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "f", pathLength: "1", style: { "--i": "0" }, d: "M8.04 15.96L5.21 18.79" }),
          /* @__PURE__ */ jsx("path", { className: "f", pathLength: "1", style: { "--i": "1" }, d: "M5.49 14.83L4.08 16.24" }),
          /* @__PURE__ */ jsx("path", { className: "f", pathLength: "1", style: { "--i": "1" }, d: "M9.17 18.51L7.76 19.92" })
        ]
      }
    )
  ] });
});
export {
  IconDeploy
};
