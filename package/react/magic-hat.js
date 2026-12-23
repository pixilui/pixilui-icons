/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-magic-hat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-magic-hat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-magic-hat .h{animation:pxi-magic-hat-h 1.1s}@keyframes pxi-magic-hat-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1.6px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(.4px) scale(1.07,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.4px) rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(.2px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-magic-hat .s{animation:pxi-magic-hat-s 1.1s}@keyframes pxi-magic-hat-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(1px) rotate(-20deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(8.4px) scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-.8px) rotate(200deg) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(.3px) rotate(176deg)}92%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}}.pxi-magic-hat .h{transform-box:view-box;transform-origin:12px 21.25px}.pxi-magic-hat .s{transform-box:view-box;transform-origin:12px 5.1px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMagicHat = forwardRef(function IconMagicHat2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-magic-hat", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-magic-hat ${className}` : "pxi pxi-magic-hat",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 11.25H21.25" }),
            /* @__PURE__ */ jsx("path", { d: "M6 11.25L7 19A2.5 2.5 0 0 0 9.5 21.25H14.5A2.5 2.5 0 0 0 17 19L18 11.25" }),
            /* @__PURE__ */ jsx("path", { d: "M6.6 15.25H17.4" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 1.6Q12.7 4.4 15.5 5.1Q12.7 5.8 12 8.6Q11.3 5.8 8.5 5.1Q11.3 4.4 12 1.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconMagicHat
};
