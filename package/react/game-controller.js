/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-game-controller{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-game-controller *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-game-controller .c{animation:pxi-game-controller-c .9s}@keyframes pxi-game-controller-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(.4px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(.4px) rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-game-controller .p{animation:pxi-game-controller-p .9s}@keyframes pxi-game-controller-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-.5px) scale(.8)}34%{transform:translateX(-.5px) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.1)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-game-controller .a{animation:pxi-game-controller-a .9s}@keyframes pxi-game-controller-a{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(2)}60%{transform:scale(1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-game-controller .b{animation:pxi-game-controller-b .9s}@keyframes pxi-game-controller-b{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(2)}76%{transform:scale(1)}100%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGameController = forwardRef(function IconGameController2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-game-controller", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-game-controller ${className}` : "pxi pxi-game-controller",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M8.25 6H15.75A5.5 5.5 0 0 1 21.1 10.3L22.1 15.6A2.9 2.9 0 0 1 17.1 18.1L15.4 16.25H8.6L6.9 18.1A2.9 2.9 0 0 1 1.9 15.6L2.9 10.3A5.5 5.5 0 0 1 8.25 6Z" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M8.4 9.4L8.4 12.6M6.8 11L10 11" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M14.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15 12L15.01 12" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16.95 9.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.25 9.9L17.26 9.9" })
        ] })
      }
    )
  ] });
});
export {
  IconGameController
};
