/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-move{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-move *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-move .g{animation:pxi-move-g .95s}@keyframes pxi-move-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(0,-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translate(-1.8px,0);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translate(0,1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(0) scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}96%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMove = forwardRef(function IconMove2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-move", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-move ${className}` : "pxi pxi-move",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 2.5V21.5M2.5 12H21.5" }),
          /* @__PURE__ */ jsx("path", { d: "M9 5L11.43 2.57A0.8 0.8 0 0 1 12.57 2.57L15 5" }),
          /* @__PURE__ */ jsx("path", { d: "M19 9L21.43 11.43A0.8 0.8 0 0 1 21.43 12.57L19 15" }),
          /* @__PURE__ */ jsx("path", { d: "M15 19L12.57 21.43A0.8 0.8 0 0 1 11.43 21.43L9 19" }),
          /* @__PURE__ */ jsx("path", { d: "M5 15L2.57 12.57A0.8 0.8 0 0 1 2.57 11.43L5 9" })
        ] })
      }
    )
  ] });
});
export {
  IconMove
};
