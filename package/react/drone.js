/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-drone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-drone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drone .r{animation:pxi-drone-r 1.1s}@keyframes pxi-drone-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}8%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drone .d{animation:pxi-drone-d 1.1s}@keyframes pxi-drone-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-1px,-.6px) rotate(-17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translate(1px,-1px) rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-drone .d{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDrone = forwardRef(function IconDrone2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-drone", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-drone ${className}` : "pxi pxi-drone",
        children: /* @__PURE__ */ jsxs("g", { className: "d", children: [
          /* @__PURE__ */ jsx("path", { d: "M8.75 10.75A2 2 0 0 1 10.75 8.75L13.25 8.75A2 2 0 0 1 15.25 10.75L15.25 13.25A2 2 0 0 1 13.25 15.25L10.75 15.25A2 2 0 0 1 8.75 13.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M9.2 9.2L6 6M14.8 9.2L18 6M9.2 14.8L6 18M14.8 14.8L18 18" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.25 5a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M16.25 5a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.25 19a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M16.25 19a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" })
        ] })
      }
    )
  ] });
});
export {
  IconDrone
};
