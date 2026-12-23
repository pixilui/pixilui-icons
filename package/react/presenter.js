/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-presenter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-presenter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-presenter .a{animation:pxi-presenter-a .9s}@keyframes pxi-presenter-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(2deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-presenter .s{animation:pxi-presenter-s .9s}@keyframes pxi-presenter-s{0%,26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translate(.8px,-.4px)}48%{transform:none}53%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}61%{transform:translate(.8px,-.4px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-presenter .h{animation:pxi-presenter-h .9s}@keyframes pxi-presenter-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(.4px) rotate(0deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translate(.6px,-.4px)}60%{transform:translate(.6px,-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-presenter .a{transform-box:view-box;transform-origin:8.25px 13.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPresenter = forwardRef(function IconPresenter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-presenter", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-presenter ${className}` : "pxi pxi-presenter",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M9.5 3H18.25A3 3 0 0 1 21.25 6V12.5A3 3 0 0 1 18.25 15.5H14.5" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M3 8a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M2.25 21V17.25A3.5 3.5 0 0 1 5.75 13.75H8.25M9.25 21V17.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.25 13.75H11.5L14.75 9.75" })
        ]
      }
    )
  ] });
});
export {
  IconPresenter
};
