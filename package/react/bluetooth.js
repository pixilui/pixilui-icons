/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bluetooth{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bluetooth *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bluetooth .r{animation:pxi-bluetooth-r .95s}@keyframes pxi-bluetooth-r{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}74%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bluetooth .g{animation:pxi-bluetooth-g .95s}@keyframes pxi-bluetooth-g{0%,68%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}79%{transform:scale(1.1)}96%{transform:none}}}.pxi-bluetooth [pathLength]{stroke-dasharray:1}.pxi-bluetooth .g{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBluetooth = forwardRef(function IconBluetooth2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bluetooth", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bluetooth ${className}` : "pxi pxi-bluetooth",
        children: /* @__PURE__ */ jsx("g", { className: "g", children: /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", d: "M5.75 7L16.79 16.16A0.8 0.8 0 0 1 16.82 17.37L13.34 20.53A0.8 0.8 0 0 1 12 19.94L12 4.06A0.8 0.8 0 0 1 13.34 3.47L16.82 6.63A0.8 0.8 0 0 1 16.79 7.84L5.75 17" }) })
      }
    )
  ] });
});
export {
  IconBluetooth
};
