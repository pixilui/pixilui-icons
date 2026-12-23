/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sailboat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sailboat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sailboat .b{animation:pxi-sailboat-b 1.2s}@keyframes pxi-sailboat-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateY(1px) rotate(-21deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(-.8px) rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sailboat .s{animation:pxi-sailboat-s 1.2s}@keyframes pxi-sailboat-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(1.15,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-sailboat .b{transform-box:view-box;transform-origin:12px 20.4px}.pxi-sailboat .s{transform-box:view-box;transform-origin:11.75px 13.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSailboat = forwardRef(function IconSailboat2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sailboat", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sailboat ${className}` : "pxi pxi-sailboat",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M3 16.5H21L19.6 18.9A3 3 0 0 1 17 20.4H7A3 3 0 0 1 4.4 18.9Z" }),
          /* @__PURE__ */ jsx("path", { d: "M11.75 2.75V16.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M11.75 3.75C15 5.5 17.75 9 18.5 13.25H11.75M8.5 7L4.75 13.25H8.5Z" })
        ] })
      }
    )
  ] });
});
export {
  IconSailboat
};
