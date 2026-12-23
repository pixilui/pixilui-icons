/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-incognito{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-incognito *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-incognito .h{animation:pxi-incognito-h .95s}@keyframes pxi-incognito-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(-1px) rotate(-13deg)}42%{transform:translateY(-1px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(.7px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(-.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-incognito .g{animation:pxi-incognito-g .95s}@keyframes pxi-incognito-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(1.1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateX(-1.3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(0,.5px)}82%{transform:none}}}.pxi-incognito .h{transform-box:view-box;transform-origin:12px 10.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconIncognito = forwardRef(function IconIncognito2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-incognito", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-incognito ${className}` : "pxi pxi-incognito",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.75 10.5L7.4 4.8A2.1 2.1 0 0 1 10.4 3.5A3.6 3.6 0 0 0 13.6 3.5A2.1 2.1 0 0 1 16.6 4.8L18.25 10.5" }),
            /* @__PURE__ */ jsx("path", { d: "M2.25 10.5H21.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "g", d: "M3.5 17.25a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 1 1 -6.5 0ZM14 17.25a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 1 1 -6.5 0ZM10 16.75A3.2 3.2 0 0 1 14 16.75" })
        ]
      }
    )
  ] });
});
export {
  IconIncognito
};
