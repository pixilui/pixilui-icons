/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bookmark-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bookmark-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bookmark-add .b{animation:pxi-bookmark-add-b .8s}@keyframes pxi-bookmark-add-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(1,.6)}26%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(.98,1.09)}68%{transform:scale(1,.98)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bookmark-add .s{animation:pxi-bookmark-add-s .8s}@keyframes pxi-bookmark-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:rotate(-90deg) scale(.3)}38%{transform:rotate(-90deg) scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:rotate(8deg) scale(1.18)}84%{transform:rotate(-2deg) scale(.98)}}}.pxi-bookmark-add .b{transform-box:view-box;transform-origin:12px 2.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBookmarkAdd = forwardRef(function IconBookmarkAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bookmark-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bookmark-add ${className}` : "pxi pxi-bookmark-add",
        children: [
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M4.75 6.75A4.25 4.25 0 0 1 9 2.5L15 2.5A4.25 4.25 0 0 1 19.25 6.75L19.25 19.27A1.3 1.3 0 0 1 17.21 20.34L12.91 17.38A1.6 1.6 0 0 0 11.09 17.38L6.79 20.34A1.3 1.3 0 0 1 4.75 19.27Z" }) }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 6.5L12 12.5M9 9.5L15 9.5" })
        ]
      }
    )
  ] });
});
export {
  IconBookmarkAdd
};
