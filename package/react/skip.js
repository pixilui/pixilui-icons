/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-skip{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-skip *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-skip .t{animation:pxi-skip-t .6s}@keyframes pxi-skip-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateX(3.4px) scaleX(.85)}55%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-skip .b{animation:pxi-skip-b .6s}@keyframes pxi-skip-b{30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{transform:translateX(1.6px)}70%{transform:translateX(-.4px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSkip = forwardRef(function IconSkip2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-skip", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-skip ${className}` : "pxi pxi-skip",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M4.25 7.61A2.2 2.2 0 0 1 7.67 5.78L14.5 10.34A2 2 0 0 1 14.5 13.66L7.67 18.22A2.2 2.2 0 0 1 4.25 16.39Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M20 4.75L20 19.25" })
        ]
      }
    )
  ] });
});
export {
  IconSkip
};
