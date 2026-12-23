/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ask-ai{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ask-ai *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ask-ai .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 80ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ask-ai .b{animation:pxi-ask-ai-b .55s}@keyframes pxi-ask-ai-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(.9) rotate(-4deg)}62%{transform:scale(1.03)}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}.pxi-ask-ai .b{transform-origin:20% 90%}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAskAi = forwardRef(function IconAskAi2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ask-ai", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ask-ai ${className}` : "pxi pxi-ask-ai",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.25 3L7.75 3A5 5 0 0 0 2.75 8L2.75 19.48A1.3 1.3 0 0 0 4.77 20.56L7.85 18.52A1.6 1.6 0 0 1 8.73 18.25L16.25 18.25A5 5 0 0 0 21.25 13.25L21.25 11.75" }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "0" }, children: /* @__PURE__ */ jsx("path", { d: "M18.75 1.5Q19.65 4.35 22.5 5.25Q19.65 6.15 18.75 9Q17.85 6.15 15 5.25Q17.85 4.35 18.75 1.5Z" }) })
        ]
      }
    )
  ] });
});
export {
  IconAskAi
};
