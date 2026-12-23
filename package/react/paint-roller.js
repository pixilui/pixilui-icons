/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-paint-roller{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-paint-roller *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paint-roller .r{animation:pxi-paint-roller-r 1s}@keyframes pxi-paint-roller-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateY(-3px) rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateY(3px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(-1.8px) rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paint-roller .w{animation:pxi-paint-roller-w 1s}@keyframes pxi-paint-roller-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(1.08,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(.94,1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.04,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-paint-roller .r{transform-box:view-box;transform-origin:11.75px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPaintRoller = forwardRef(function IconPaintRoller2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-paint-roller", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-paint-roller ${className}` : "pxi pxi-paint-roller",
        children: /* @__PURE__ */ jsxs("g", { className: "r", children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M2.75 5A2 2 0 0 1 4.75 3L16.25 3A2 2 0 0 1 18.25 5L18.25 6.75A2 2 0 0 1 16.25 8.75L4.75 8.75A2 2 0 0 1 2.75 6.75Z" }),
          /* @__PURE__ */ jsx("path", { d: "M18.25 5.9H19A2.25 2.25 0 0 1 21.25 8.15V9.5A2.25 2.25 0 0 1 19 11.75H13.75A2 2 0 0 0 11.75 13.75V15" }),
          /* @__PURE__ */ jsx("path", { d: "M9.75 16.5A1.5 1.5 0 0 1 11.25 15L12.25 15A1.5 1.5 0 0 1 13.75 16.5L13.75 20A1.5 1.5 0 0 1 12.25 21.5L11.25 21.5A1.5 1.5 0 0 1 9.75 20Z" })
        ] })
      }
    )
  ] });
});
export {
  IconPaintRoller
};
