/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-generating{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-generating *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-generating .r{animation:pxi-generating-r 1.1s}@keyframes pxi-generating-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(385deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:rotate(356deg)}98%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-generating .s{animation:pxi-generating-s 1.1s}@keyframes pxi-generating-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(.55);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(45deg) scale(1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(75deg) scale(.75);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(90deg) scale(1.05)}96%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-generating .r{transform-box:view-box;transform-origin:12px 12px}.pxi-generating .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGenerating = forwardRef(function IconGenerating2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-generating", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-generating ${className}` : "pxi pxi-generating",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M16.62 3.99A9.25 9.25 0 1 1 2.89 10.39" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 7.6Q12.88 11.12 16.4 12Q12.88 12.88 12 16.4Q11.12 12.88 7.6 12Q11.12 11.12 12 7.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconGenerating
};
