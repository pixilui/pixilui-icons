/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-infinity{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-infinity *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-infinity .l{animation:pxi-infinity-l .95s}@keyframes pxi-infinity-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{stroke-dashoffset:-1;opacity:1}34.1%,35%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{opacity:1}80%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-infinity .g{animation:pxi-infinity-g .95s}@keyframes pxi-infinity-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-infinity [pathLength]{stroke-dasharray:1}.pxi-infinity .g{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconInfinity = forwardRef(function IconInfinity2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-infinity", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-infinity ${className}` : "pxi pxi-infinity",
        children: /* @__PURE__ */ jsx("g", { className: "g", children: /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M12 12C10 9 8.6 7 6.5 7A5 5 0 0 0 6.5 17C8.6 17 10 15 12 12C14 9 15.4 7 17.5 7A5 5 0 0 1 17.5 17C15.4 17 14 15 12 12" }) })
      }
    )
  ] });
});
export {
  IconInfinity
};
