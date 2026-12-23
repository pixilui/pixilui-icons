/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bookmark-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bookmark-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bookmark-check .b{animation:pxi-bookmark-check-b .9s}@keyframes pxi-bookmark-check-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(.6deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bookmark-check .k{animation:pxi-bookmark-check-k .9s}@keyframes pxi-bookmark-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}}.pxi-bookmark-check [pathLength]{stroke-dasharray:1}.pxi-bookmark-check .b{transform-box:view-box;transform-origin:12px 2.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBookmarkCheck = forwardRef(function IconBookmarkCheck2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bookmark-check", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bookmark-check ${className}` : "pxi pxi-bookmark-check",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.75 6.75A4.25 4.25 0 0 1 9 2.5L15 2.5A4.25 4.25 0 0 1 19.25 6.75L19.25 19.27A1.3 1.3 0 0 1 17.21 20.34L12.91 17.38A1.6 1.6 0 0 0 11.09 17.38L6.79 20.34A1.3 1.3 0 0 1 4.75 19.27Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M8.94 9.92L10.84 11.75A0.4 0.4 0 0 0 11.42 11.71L15.06 7.29" })
        ] })
      }
    )
  ] });
});
export {
  IconBookmarkCheck
};
