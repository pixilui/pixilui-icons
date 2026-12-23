/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-wine{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-wine *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wine .w{animation:pxi-wine-w 1.15s}@keyframes pxi-wine-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wine .l{animation:pxi-wine-l 1.15s}@keyframes pxi-wine-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:skewY(22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:skewY(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:skewY(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:skewY(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-wine .w{transform-box:view-box;transform-origin:12px 21.25px}.pxi-wine .l{transform-box:view-box;transform-origin:12px 8px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWine = forwardRef(function IconWine2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-wine", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-wine ${className}` : "pxi pxi-wine",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { d: "M7 2.75H17L17.6 8A5.65 5.65 0 0 1 6.4 8Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 13.75V21.25M8 21.25H16" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6.5 8C8.4 6.9 10.2 6.9 12 8C13.8 9.1 15.6 9.1 17.5 8" })
        ] })
      }
    )
  ] });
});
export {
  IconWine
};
