/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cluster{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cluster *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cluster .r{animation:pxi-cluster-r 1s}@keyframes pxi-cluster-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-12deg) scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(130deg) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(117deg) scale(1)}92%{transform:rotate(120deg)}100%{transform:rotate(120deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cluster .h{animation:pxi-cluster-h 1s}@keyframes pxi-cluster-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.78);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.06)}88%{transform:none}}}.pxi-cluster .r{transform-box:view-box;transform-origin:12px 12.9px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCluster = forwardRef(function IconCluster2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cluster", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cluster ${className}` : "pxi pxi-cluster",
        children: /* @__PURE__ */ jsxs("g", { className: "r", children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M11.55 2.56A0.9 0.9 0 0 1 12.45 2.56L15.62 4.39A0.9 0.9 0 0 1 16.07 5.17L16.07 8.83A0.9 0.9 0 0 1 15.62 9.61L12.45 11.44A0.9 0.9 0 0 1 11.55 11.44L8.38 9.61A0.9 0.9 0 0 1 7.93 8.83L7.93 5.17A0.9 0.9 0 0 1 8.38 4.39Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.65 11.46A0.9 0.9 0 0 1 7.55 11.46L10.72 13.29A0.9 0.9 0 0 1 11.17 14.07L11.17 17.73A0.9 0.9 0 0 1 10.72 18.51L7.55 20.34A0.9 0.9 0 0 1 6.65 20.34L3.48 18.51A0.9 0.9 0 0 1 3.03 17.73L3.03 14.07A0.9 0.9 0 0 1 3.48 13.29Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M16.45 11.46A0.9 0.9 0 0 1 17.35 11.46L20.52 13.29A0.9 0.9 0 0 1 20.97 14.07L20.97 17.73A0.9 0.9 0 0 1 20.52 18.51L17.35 20.34A0.9 0.9 0 0 1 16.45 20.34L13.28 18.51A0.9 0.9 0 0 1 12.83 17.73L12.83 14.07A0.9 0.9 0 0 1 13.28 13.29Z" })
        ] })
      }
    )
  ] });
});
export {
  IconCluster
};
