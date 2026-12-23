/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-basket{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-basket *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-basket .w{animation:pxi-basket-w .95s}@keyframes pxi-basket-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.6px) rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(-1.6px) rotate(10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.6px) rotate(0deg) scale(1.04,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-basket .u{animation:pxi-basket-u .95s}@keyframes pxi-basket-u{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-basket .v{animation:pxi-basket-v .95s}@keyframes pxi-basket-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-basket .w{transform-box:view-box;transform-origin:12px 21px}.pxi-basket .u{transform-box:view-box;transform-origin:6.5px 10px}.pxi-basket .v{transform-box:view-box;transform-origin:17.5px 10px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBasket = forwardRef(function IconBasket2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-basket", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-basket ${className}` : "pxi pxi-basket",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { d: "M3 10H21L19.4 18A3.75 3.75 0 0 1 15.7 21H8.3A3.75 3.75 0 0 1 4.6 18Z" }),
          /* @__PURE__ */ jsx("path", { d: "M9.25 13.75V17.25M14.75 13.75V17.25" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M9.5 3.5L6.5 10" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M14.5 3.5L17.5 10" })
        ] })
      }
    )
  ] });
});
export {
  IconBasket
};
