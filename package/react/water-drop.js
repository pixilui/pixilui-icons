/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-water-drop{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-water-drop *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-water-drop .d{animation:pxi-water-drop-d 1s}@keyframes pxi-water-drop-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(4px) scale(1.1,.7);opacity:0}17%,22%{transform:translateY(-6px) scale(.6,.8);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{opacity:1}42%{transform:translateY(.5px) scale(1.25,.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-.4px) scale(.88,1.13)}72%{transform:scale(1.07,.94)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-water-drop .s{animation:pxi-water-drop-s 1s}@keyframes pxi-water-drop-s{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-.8px) rotate(14deg)}78%{transform:none}}}.pxi-water-drop .d{transform-box:view-box;transform-origin:12px 21.3px}.pxi-water-drop .s{transform-box:view-box;transform-origin:12px 14.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWaterDrop = forwardRef(function IconWaterDrop2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-water-drop", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-water-drop ${className}` : "pxi pxi-water-drop",
        children: /* @__PURE__ */ jsxs("g", { className: "d", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 2.5C15.5 6.1 18.9 10.2 18.9 14.4A6.9 6.9 0 0 1 5.1 14.4C5.1 10.2 8.5 6.1 12 2.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.4 14.75A3.4 3.4 0 0 1 12.4 17.9" })
        ] })
      }
    )
  ] });
});
export {
  IconWaterDrop
};
