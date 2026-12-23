/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-regenerate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-regenerate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-regenerate .r{animation:pxi-regenerate-turn .65s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-regenerate-turn{to{transform:rotate(1turn)}}:is([data-working],[aria-busy=true]) .pxi-regenerate .r{animation:pxi-regenerate-turn .8s linear infinite}}.pxi-regenerate .r{transform-box:view-box;transform-origin:12px 12px}[data-pxi-paused] .pxi-regenerate *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRegenerate = forwardRef(function IconRegenerate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-regenerate", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-regenerate ${className}` : "pxi pxi-regenerate",
        children: /* @__PURE__ */ jsxs("g", { className: "r", children: [
          /* @__PURE__ */ jsx("path", { d: "M20.66 13.22A8.75 8.75 0 1 1 19.8 8.03" }),
          /* @__PURE__ */ jsx("path", { d: "M20.25 3.5L20.25 7A1 1 0 0 1 19.25 8L15.75 8" })
        ] })
      }
    )
  ] });
});
export {
  IconRegenerate
};
