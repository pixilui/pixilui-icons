/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-code .a{animation:pxi-ai-code-a .8s}@keyframes pxi-ai-code-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(2.6px) scale(.92);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(-1.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-code .b{animation:pxi-ai-code-b .8s}@keyframes pxi-ai-code-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(-2.6px) scale(.92);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(-.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-code .s{animation:pxi-ai-code-s .8s}@keyframes pxi-ai-code-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-45deg) scale(.4)}40%{transform:rotate(-45deg) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(90deg) scale(1.25)}80%{transform:rotate(90deg) scale(.96)}100%{transform:rotate(90deg)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiCode = forwardRef(function IconAiCode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-code", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-code ${className}` : "pxi pxi-ai-code",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7.25 6.5L2.58 11.3A1 1 0 0 0 2.58 12.7L7.25 17.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16.75 6.5L21.42 11.3A1 1 0 0 1 21.42 12.7L16.75 17.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 8Q12.96 11.04 16 12Q12.96 12.96 12 16Q11.04 12.96 8 12Q11.04 11.04 12 8Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiCode
};
