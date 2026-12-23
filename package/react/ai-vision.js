/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-vision{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-vision *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-vision .s{animation:pxi-ai-vision-s 1s}@keyframes pxi-ai-vision-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(-4.4px) scale(.7)}26%{transform:translateX(-4.4px) scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(4.4px) scale(.7)}54%{transform:translateX(4.4px) scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateX(0) rotate(90deg) scale(1.3)}90%{transform:rotate(90deg) scale(.96)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-vision .e{animation:pxi-ai-vision-e 1s}@keyframes pxi-ai-vision-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:scale(1,.86)}54%{transform:scale(1,.86);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(1.05,1.2)}90%{transform:scale(1,.98)}100%{transform:scale(1)}}}.pxi-ai-vision .e{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiVision = forwardRef(function IconAiVision2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-vision", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-vision ${className}` : "pxi pxi-ai-vision",
        children: [
          /* @__PURE__ */ jsx("path", { className: "e", d: "M2.3 13C1.9 12.4 1.9 11.6 2.3 11C4.5 7.6 8 5.5 12 5.5C16 5.5 19.5 7.6 21.7 11C22.1 11.6 22.1 12.4 21.7 13C19.5 16.4 16 18.5 12 18.5C8 18.5 4.5 16.4 2.3 13Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 8Q12.96 11.04 16 12Q12.96 12.96 12 16Q11.04 12.96 8 12Q11.04 11.04 12 8Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiVision
};
