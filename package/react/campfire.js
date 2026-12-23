/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-campfire{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-campfire *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-campfire .f{animation:pxi-campfire-f 1.1s}@keyframes pxi-campfire-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:scale(.8,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:skewX(13deg) scale(1.02,1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:skewX(-10deg) scale(.96,.82);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:skewX(10deg) scale(.98,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:skewX(-5deg) scale(1.03,.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-campfire .w{animation:pxi-campfire-w 1.1s}@keyframes pxi-campfire-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:none}}}.pxi-campfire .f{transform-box:view-box;transform-origin:12px 15.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCampfire = forwardRef(function IconCampfire2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-campfire", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-campfire ${className}` : "pxi pxi-campfire",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M4 21.25L20 16.75M20 21.25L4 16.75" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12 2.5C12.6 5.75 16.5 7 16.5 11A4.5 4.5 0 0 1 7.5 11C7.5 9.2 8.4 8 9.4 7.1C9.7 8 10.2 8.6 11 8.9C10.6 6.5 11 4.2 12 2.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconCampfire
};
