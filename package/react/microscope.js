/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-microscope{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-microscope *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-microscope .l{animation:pxi-microscope-l 1.1s}@keyframes pxi-microscope-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translate(-1.3px,-2.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translate(.9px,1.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translate(-.8px,-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translate(.4px,.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-microscope .s{animation:pxi-microscope-s 1.1s}@keyframes pxi-microscope-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(1.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1.08,1)}88%{transform:none}}}.pxi-microscope .s{transform-box:view-box;transform-origin:10.1px 17.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMicroscope = forwardRef(function IconMicroscope2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-microscope", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-microscope ${className}` : "pxi pxi-microscope",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "l", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.05 5.08A1.5 1.5 0 0 1 7.88 3.13L9.27 2.56A1.5 1.5 0 0 1 11.22 3.39L13.65 9.42A1.5 1.5 0 0 1 12.82 11.37L11.43 11.94A1.5 1.5 0 0 1 9.48 11.11Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12.4 13.4L13.9 12.8" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M14 6.5A7.25 7.25 0 0 1 16.5 19.4M4 21.25H20" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M7 17.25H13.25" })
        ]
      }
    )
  ] });
});
export {
  IconMicroscope
};
