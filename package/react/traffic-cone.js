/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-traffic-cone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-traffic-cone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-traffic-cone .c{animation:pxi-traffic-cone-c 1.1s}@keyframes pxi-traffic-cone-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(1px,-.6px) rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-1px,-.6px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-traffic-cone .c{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTrafficCone = forwardRef(function IconTrafficCone2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-traffic-cone", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-traffic-cone ${className}` : "pxi pxi-traffic-cone",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M6 19.75L10.2 4.2A1.75 1.75 0 0 1 11.9 2.9H12.1A1.75 1.75 0 0 1 13.8 4.2L18 19.75" }),
          /* @__PURE__ */ jsx("path", { d: "M8.9 9.25H15.1M7.5 14.5H16.5" }),
          /* @__PURE__ */ jsx("path", { d: "M2.75 19.75H21.25" })
        ] })
      }
    )
  ] });
});
export {
  IconTrafficCone
};
