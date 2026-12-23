/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-earth{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-earth *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-earth .l{animation:pxi-earth-l 1.2s}@keyframes pxi-earth-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(-1.02,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-earth .e{animation:pxi-earth-e 1.2s}@keyframes pxi-earth-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-earth .l{transform-box:view-box;transform-origin:12px 12px}.pxi-earth .e{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEarth = forwardRef(function IconEarth2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-earth", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-earth ${className}` : "pxi pxi-earth",
        children: [
          /* @__PURE__ */ jsx("g", { className: "e", children: /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }) }),
          /* @__PURE__ */ jsxs("g", { className: "l", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.4 8.75C6 9.75 8.75 8.5 9.5 6.5C9.9 5.4 9 4.5 9.25 3.2" }),
            /* @__PURE__ */ jsx("path", { d: "M20.9 9.5C18.5 8.5 14.5 8.75 14 11.25C13.5 13.75 16.75 13.5 16.75 16.25C16.75 17.5 16.4 18.75 16.6 19.9" }),
            /* @__PURE__ */ jsx("path", { d: "M3.2 14.6C5 13.9 8 14 8.5 16.25C8.9 18.2 7.4 18.4 7.75 20.2" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconEarth
};
