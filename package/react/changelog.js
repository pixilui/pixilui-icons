/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-changelog{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-changelog *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-changelog .a{animation:pxi-changelog-a 1.1s}@keyframes pxi-changelog-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-90deg) scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:rotate(8deg) scale(1.15)}52%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-changelog .b{animation:pxi-changelog-b 1.1s}@keyframes pxi-changelog-b{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.25)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-changelog .c{animation:pxi-changelog-c 1.1s}@keyframes pxi-changelog-c{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.25,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-changelog .x{animation:pxi-changelog-x 1.1s}@keyframes pxi-changelog-x{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateX(-1.5px) scale(.05,1)}18%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(1.05,1)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-changelog .y{animation:pxi-changelog-y 1.1s}@keyframes pxi-changelog-y{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(-1.5px) scale(.05,1)}32%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.07,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-changelog .z{animation:pxi-changelog-z 1.1s}@keyframes pxi-changelog-z{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(-1.5px) scale(.05,1)}46%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.05,1)}86%{transform:none}}}.pxi-changelog .x{transform-box:view-box;transform-origin:11px 5px}.pxi-changelog .y{transform-box:view-box;transform-origin:11px 12px}.pxi-changelog .z{transform-box:view-box;transform-origin:11px 19px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChangelog = forwardRef(function IconChangelog2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-changelog", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-changelog ${className}` : "pxi pxi-changelog",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5 2.9L5 7.1M2.9 5L7.1 5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3.4 12a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2.9 19L7.1 19" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M11 5H21" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M11 12H18" }),
          /* @__PURE__ */ jsx("path", { className: "z", d: "M11 19H19.5" })
        ]
      }
    )
  ] });
});
export {
  IconChangelog
};
