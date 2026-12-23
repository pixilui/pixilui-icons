/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-roadblock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-roadblock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-roadblock .b{animation:pxi-roadblock-b 1s}@keyframes pxi-roadblock-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-3px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(1.4px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-1px) rotate(-3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(.6px) rotate(1deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-roadblock .l{animation:pxi-roadblock-l 1s}@keyframes pxi-roadblock-l{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(.99,1.03)}74%{transform:none}}}.pxi-roadblock .b{transform-box:view-box;transform-origin:5px 9.4px}.pxi-roadblock .l{transform-box:view-box;transform-origin:12px 20.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRoadblock = forwardRef(function IconRoadblock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-roadblock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-roadblock ${className}` : "pxi pxi-roadblock",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 8A2 2 0 0 1 4.25 6L19.75 6A2 2 0 0 1 21.75 8L21.75 10.75A2 2 0 0 1 19.75 12.75L4.25 12.75A2 2 0 0 1 2.25 10.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M9.25 6L5.75 12.75M14.25 6L10.75 12.75M19.25 6L15.75 12.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6 12.75V20.5M18 12.75V20.5M3.5 20.5H8.5M15.5 20.5H20.5M6 6V3.5M18 6V3.5" })
        ]
      }
    )
  ] });
});
export {
  IconRoadblock
};
