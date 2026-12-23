/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-plus-circle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-plus-circle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plus-circle .s{animation:pxi-plus-circle-s .85s}@keyframes pxi-plus-circle-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-50deg) scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(200deg) scale(1.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(176deg) scale(.96)}94%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plus-circle .r{animation:pxi-plus-circle-r .85s}@keyframes pxi-plus-circle-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.88)}26%{transform:scale(.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.09)}72%{transform:scale(.99)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPlusCircle = forwardRef(function IconPlusCircle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-plus-circle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-plus-circle ${className}` : "pxi pxi-plus-circle",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 8.1L12 15.9M8.1 12L15.9 12" })
        ]
      }
    )
  ] });
});
export {
  IconPlusCircle
};
