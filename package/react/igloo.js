/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-igloo{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-igloo *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-igloo .i{animation:pxi-igloo-i 1s}@keyframes pxi-igloo-i{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.1,.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-2px) scale(.92,1.12);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:scale(1.08,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(.98,1.05)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-igloo .d{animation:pxi-igloo-d 1s}@keyframes pxi-igloo-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.12,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-1.4px) scale(.86,1.2);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:scale(1.15,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(.96,1.06)}94%{transform:none}}}.pxi-igloo .i{transform-box:view-box;transform-origin:12px 19.5px}.pxi-igloo .d{transform-box:view-box;transform-origin:12px 19.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconIgloo = forwardRef(function IconIgloo2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-igloo", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-igloo ${className}` : "pxi pxi-igloo",
        children: /* @__PURE__ */ jsxs("g", { className: "i", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.5 19.5V15.75A9.5 9.5 0 0 1 21.5 15.75V19.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M8.5 19.5V17.25A3.5 3.5 0 0 1 15.5 17.25V19.5" }),
          /* @__PURE__ */ jsx("path", { d: "M3 13H7.5M16.5 13H21M12 6.25V9.75" })
        ] })
      }
    )
  ] });
});
export {
  IconIgloo
};
