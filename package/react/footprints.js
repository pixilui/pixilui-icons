/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-footprints{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-footprints *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-footprints .a{animation:pxi-footprints-a 1.1s}@keyframes pxi-footprints-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-6px);opacity:0}17%,20%{transform:translateY(7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}27%{opacity:1}42%{transform:translateY(0) scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-footprints .b{animation:pxi-footprints-b 1.1s}@keyframes pxi-footprints-b{0%,44%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(-4px);opacity:0}59%,62%{transform:translateY(8px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}69%{opacity:1}84%{transform:translateY(0) scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}98%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFootprints = forwardRef(function IconFootprints2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-footprints", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-footprints ${className}` : "pxi pxi-footprints",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.26 9.31A2.33 2.33 0 0 1 6.58 6.75L6.75 6.75A2.4 2.4 0 0 1 9.15 9.15L9.15 13.25A1.9 1.9 0 0 1 7.25 15.15L6.39 15.15A1.7 1.7 0 0 1 4.7 13.62ZM5.05 18H8.65V18.75A1.8 1.8 0 0 1 5.05 18.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M19.74 5.56A2.33 2.33 0 0 0 17.42 3L17.25 3A2.4 2.4 0 0 0 14.85 5.4L14.85 9.5A1.9 1.9 0 0 0 16.75 11.4L17.61 11.4A1.7 1.7 0 0 0 19.3 9.87ZM18.95 14.25H15.35V15A1.8 1.8 0 0 0 18.95 15Z" })
        ]
      }
    )
  ] });
});
export {
  IconFootprints
};
