/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-keyboard{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-keyboard *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-keyboard .k{animation:pxi-ai-keyboard-k .52s calc(var(--i)*130ms)}@keyframes pxi-ai-keyboard-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(1.6px) scale(.95,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.4px)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-keyboard .s{animation:pxi-ai-keyboard-s 1.1s}@keyframes pxi-ai-keyboard-s{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(1.2px) scale(.97,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-.6px) scale(1.01,1.03)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-keyboard .a{animation:pxi-ai-keyboard-a 1.1s}@keyframes pxi-ai-keyboard-a{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(90deg) scale(1.2)}90%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-keyboard .a{transform-box:view-box;transform-origin:12px 16.6px}.pxi-ai-keyboard .s{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiKeyboard = forwardRef(function IconAiKeyboard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-keyboard", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-keyboard ${className}` : "pxi pxi-ai-keyboard",
        children: [
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "0" }, d: "M2.25 5.3A1.8 1.8 0 0 1 4.05 3.5L6.2 3.5A1.8 1.8 0 0 1 8 5.3L8 8.2A1.8 1.8 0 0 1 6.2 10L4.05 10A1.8 1.8 0 0 1 2.25 8.2Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "1" }, d: "M10.25 5.3A1.8 1.8 0 0 1 12.05 3.5L19.95 3.5A1.8 1.8 0 0 1 21.75 5.3L21.75 8.2A1.8 1.8 0 0 1 19.95 10L12.05 10A1.8 1.8 0 0 1 10.25 8.2Z" }),
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 14.9A2.4 2.4 0 0 1 4.65 12.5L19.35 12.5A2.4 2.4 0 0 1 21.75 14.9L21.75 18.35A2.4 2.4 0 0 1 19.35 20.75L4.65 20.75A2.4 2.4 0 0 1 2.25 18.35Z" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M12 13.9Q12.54 16.06 14.7 16.6Q12.54 17.14 12 19.3Q11.46 17.14 9.3 16.6Q11.46 16.06 12 13.9Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconAiKeyboard
};
