/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-suggest{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-suggest *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-suggest .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 60ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-suggest .g{animation:pxi-suggest-rock .6s}@keyframes pxi-suggest-rock{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:rotate(-12deg)}62%{transform:rotate(6deg)}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}.pxi-suggest .g{transform-origin:50% 100%}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSuggest = forwardRef(function IconSuggest2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-suggest", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-suggest ${className}` : "pxi pxi-suggest",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { d: "M9 17.25C9 16.1 8.4 15.3 7.6 14.6A7 7 0 1 1 16.4 14.6C15.6 15.3 15 16.1 15 17.25ZM9.5 20.75H14.5" }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "0" }, children: /* @__PURE__ */ jsx("path", { d: "M12 5.8Q12.82 8.38 15.4 9.2Q12.82 10.02 12 12.6Q11.18 10.02 8.6 9.2Q11.18 8.38 12 5.8Z" }) })
        ] })
      }
    )
  ] });
});
export {
  IconSuggest
};
