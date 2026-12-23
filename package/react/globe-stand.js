/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-globe-stand{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-globe-stand *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-globe-stand .m{animation:pxi-globe-stand-m 1.15s}@keyframes pxi-globe-stand-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:scale(0,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(0,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1.5,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:scale(1.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-globe-stand .g{animation:pxi-globe-stand-g 1.15s}@keyframes pxi-globe-stand-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-globe-stand .m{transform-box:view-box;transform-origin:11px 9.75px}.pxi-globe-stand .g{transform-box:view-box;transform-origin:11px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGlobeStand = forwardRef(function IconGlobeStand2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-globe-stand", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-globe-stand ${className}` : "pxi pxi-globe-stand",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "g", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.25 9.75a6.75 6.75 0 1 1 13.5 0a6.75 6.75 0 1 1 -13.5 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "m", d: "M8.25 9.75A2.75 6.75 0 1 1 13.75 9.75A2.75 6.75 0 1 1 8.25 9.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M17.5 3.75A9.6 9.6 0 0 1 5 17.35M11 19.35V21.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M7.5 21.75H14.5" })
        ]
      }
    )
  ] });
});
export {
  IconGlobeStand
};
