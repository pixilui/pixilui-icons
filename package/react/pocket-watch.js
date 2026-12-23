/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pocket-watch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pocket-watch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pocket-watch .w{animation:pxi-pocket-watch-w 1.25s}@keyframes pxi-pocket-watch-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(-19deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}95%{transform:none}}}.pxi-pocket-watch .w{transform-box:view-box;transform-origin:12px 2px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPocketWatch = forwardRef(function IconPocketWatch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pocket-watch", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pocket-watch ${className}` : "pxi pxi-pocket-watch",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.5 14.25a7.5 7.5 0 1 1 15 0a7.5 7.5 0 1 1 -15 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 6.75V5M12 10.25V14.25L14.5 15.75" }),
          /* @__PURE__ */ jsx("path", { d: "M10.4 3.4a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" })
        ] })
      }
    )
  ] });
});
export {
  IconPocketWatch
};
