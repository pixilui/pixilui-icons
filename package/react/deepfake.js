/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-deepfake{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-deepfake *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-deepfake .b{animation:pxi-deepfake-b 1.1s}@keyframes pxi-deepfake-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(2.6px)}30%{transform:translateX(2.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translate(5px,-2px);opacity:0}45%{transform:translate(5px,2px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}72%{transform:translate(-.6px,0)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-deepfake .a{animation:pxi-deepfake-a 1.1s}@keyframes pxi-deepfake-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(-1.8px)}48%{transform:translateX(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(.5px)}88%{transform:none}}}.pxi-deepfake .e{stroke-dasharray:2.24 2.24}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDeepfake = forwardRef(function IconDeepfake2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-deepfake", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-deepfake ${className}` : "pxi pxi-deepfake",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 3A5 5 0 0 0 12 13" }),
            /* @__PURE__ */ jsx("path", { d: "M12 16.5C7.1 16.5 3.9 18.3 3 21.5" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { className: "e", d: "M12 3A5 5 0 0 1 12 13" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M12 16.5C16.9 16.5 20.1 18.3 21 21.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconDeepfake
};
