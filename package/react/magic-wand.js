/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-magic-wand{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-magic-wand *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-magic-wand .w{animation:pxi-magic-wand-w 1s}@keyframes pxi-magic-wand-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:rotate(-40deg)}26%{transform:rotate(-40deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(-6deg)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-magic-wand .s{animation:pxi-magic-wand-s .72s calc(var(--i)*70ms)}@keyframes pxi-magic-wand-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(0)}36%{transform:translate(-3px,-3px) rotate(-200deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(14deg) scale(1.15)}86%{transform:scale(.95)}100%{transform:rotate(0deg) scale(1)}}}.pxi-magic-wand .w{transform-box:view-box;transform-origin:4.2px 18.8px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMagicWand = forwardRef(function IconMagicWand2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-magic-wand", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-magic-wand ${className}` : "pxi pxi-magic-wand",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "w", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.81 18.34A1.2 1.2 0 0 1 3.81 16.64L14.84 5.61A1.2 1.2 0 0 1 16.54 5.61L17.39 6.46A1.2 1.2 0 0 1 17.39 8.16L6.36 19.19A1.2 1.2 0 0 1 4.66 19.19Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12.7 7.9L15.1 10.3" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "0" }, d: "M18.75 13Q19.3 15.2 21.5 15.75Q19.3 16.3 18.75 18.5Q18.2 16.3 16 15.75Q18.2 15.2 18.75 13Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "1" }, d: "M6 3Q6.5 5 8.5 5.5Q6.5 6 6 8Q5.5 6 3.5 5.5Q5.5 5 6 3Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "2" }, d: "M20.2 20.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM20.5 20.5L20.51 20.5" })
        ]
      }
    )
  ] });
});
export {
  IconMagicWand
};
