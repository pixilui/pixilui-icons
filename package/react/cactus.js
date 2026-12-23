/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cactus{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cactus *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cactus .c{animation:pxi-cactus-c 1.05s}@keyframes pxi-cactus-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:skewX(9deg) scale(1,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:skewX(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:skewX(9deg) scale(1,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:skewX(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cactus .l{animation:pxi-cactus-l 1.05s}@keyframes pxi-cactus-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cactus .r{animation:pxi-cactus-r 1.05s}@keyframes pxi-cactus-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateY(1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateY(1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-cactus .c{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCactus = forwardRef(function IconCactus2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cactus", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cactus ${className}` : "pxi pxi-cactus",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.25 20.75V5.25A2.75 2.75 0 0 1 14.75 5.25V20.75" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M9.25 15.25H7.75A3.25 3.25 0 0 1 4.5 12V9.75" }),
            /* @__PURE__ */ jsx("path", { className: "r", d: "M14.75 13H16.25A3.25 3.25 0 0 0 19.5 9.75V7.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M4.5 20.75H19.5" })
        ]
      }
    )
  ] });
});
export {
  IconCactus
};
