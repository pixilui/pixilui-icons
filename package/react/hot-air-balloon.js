/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hot-air-balloon{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hot-air-balloon *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hot-air-balloon .b{animation:pxi-hot-air-balloon-b 1.4s}@keyframes pxi-hot-air-balloon-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(1.4px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(-2px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(.4px) rotate(1.5deg)}97%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hot-air-balloon .e{animation:pxi-hot-air-balloon-e 1.4s}@keyframes pxi-hot-air-balloon-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.92,.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(1.07,1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:scale(.99)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hot-air-balloon .k{animation:pxi-hot-air-balloon-k 1.4s}@keyframes pxi-hot-air-balloon-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(.8px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(-1.2px) rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(.4px) rotate(3deg)}97%{transform:none}}}.pxi-hot-air-balloon .b{transform-box:view-box;transform-origin:12px 9.5px}.pxi-hot-air-balloon .e{transform-box:view-box;transform-origin:12px 16.9px}.pxi-hot-air-balloon .k{transform-box:view-box;transform-origin:12px 17px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHotAirBalloon = forwardRef(function IconHotAirBalloon2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hot-air-balloon", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hot-air-balloon ${className}` : "pxi pxi-hot-air-balloon",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { className: "e", d: "M12 2.25A7.25 7.25 0 0 1 19.25 9.5C19.25 12.6 16.6 14.75 14.9 16.9H9.1C7.4 14.75 4.75 12.6 4.75 9.5A7.25 7.25 0 0 1 12 2.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M12 2.25C9.7 4.3 9 6.75 9 9.5C9 12.25 9.8 14.75 10.5 16.9M12 2.25C14.3 4.3 15 6.75 15 9.5C15 12.25 14.2 14.75 13.5 16.9" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M9.6 20A0.9 0.9 0 0 1 10.5 19.1L13.5 19.1A0.9 0.9 0 0 1 14.4 20L14.4 21.1A0.9 0.9 0 0 1 13.5 22L10.5 22A0.9 0.9 0 0 1 9.6 21.1Z" })
        ] })
      }
    )
  ] });
});
export {
  IconHotAirBalloon
};
