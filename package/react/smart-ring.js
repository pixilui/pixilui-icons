/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-smart-ring{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-smart-ring *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-ring .r{animation:pxi-smart-ring-r 1.05s}@keyframes pxi-smart-ring-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.1,1)}24%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(.96,1.02)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-ring .s{animation:pxi-smart-ring-s 1.05s}@keyframes pxi-smart-ring-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(-.4px) scale(.15,1)}24%{transform:translateY(-.4px) scale(.15,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-.8px) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(98deg)}90%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-smart-ring .r{transform-box:view-box;transform-origin:12px 15px}.pxi-smart-ring .s{transform-box:view-box;transform-origin:12px 4.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSmartRing = forwardRef(function IconSmartRing2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-smart-ring", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-smart-ring ${className}` : "pxi pxi-smart-ring",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.1 15a6.9 6.9 0 1 1 13.8 0a6.9 6.9 0 1 1 -13.8 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M8 15a4 4 0 1 1 8 0a4 4 0 1 1 -8 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 1.3Q12.62 3.78 15.1 4.4Q12.62 5.02 12 7.5Q11.38 5.02 8.9 4.4Q11.38 3.78 12 1.3Z" })
        ]
      }
    )
  ] });
});
export {
  IconSmartRing
};
