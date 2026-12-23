/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-split-view{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-split-view *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-split-view .a{animation:pxi-split-view-a .9s}@keyframes pxi-split-view-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateX(2px) scale(.5,1)}30%{transform:translateX(2px) scale(.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(-1.8px) scale(1.05,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-split-view .b{animation:pxi-split-view-b .9s}@keyframes pxi-split-view-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateX(-2px) scale(.5,1)}30%{transform:translateX(-2px) scale(.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateX(1.8px) scale(1.05,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-split-view .l{animation:pxi-split-view-l .9s}@keyframes pxi-split-view-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(1,.1)}28%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1,1.12)}72%{transform:none}}}.pxi-split-view .a{transform-box:view-box;transform-origin:12px 12px}.pxi-split-view .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSplitView = forwardRef(function IconSplitView2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-split-view", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-split-view ${className}` : "pxi pxi-split-view",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.5 3.5H7A4.75 4.75 0 0 0 2.25 8.25V15.75A4.75 4.75 0 0 0 7 20.5H9.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.5 3.5H17A4.75 4.75 0 0 1 21.75 8.25V15.75A4.75 4.75 0 0 1 17 20.5H14.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 2V22" })
        ]
      }
    )
  ] });
});
export {
  IconSplitView
};
