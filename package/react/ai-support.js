/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-support{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-support *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-support .h{animation:pxi-ai-support-h 1.05s}@keyframes pxi-ai-support-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(1px) rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1px) rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-support .s{animation:pxi-ai-support-s 1.05s}@keyframes pxi-ai-support-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:scale(.55);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(45deg) scale(1.16);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(70deg) scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(100deg) scale(1.15)}86%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-support .h{transform-box:view-box;transform-origin:12px 14px}.pxi-ai-support .s{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiSupport = forwardRef(function IconAiSupport2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-support", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-support ${className}` : "pxi pxi-ai-support",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M4 13V11.25A8 8 0 0 1 20 11.25V13" }),
            /* @__PURE__ */ jsx("path", { d: "M2.75 14A2 2 0 0 1 4.75 12H5.25A2 2 0 0 1 7.25 14V16.75A2 2 0 0 1 5.25 18.75H4.75A2 2 0 0 1 2.75 16.75ZM16.75 14A2 2 0 0 1 18.75 12H19.25A2 2 0 0 1 21.25 14V16.75A2 2 0 0 1 19.25 18.75H18.75A2 2 0 0 1 16.75 16.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M19 18.75A3.25 3.25 0 0 1 15.75 21.75H12" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 9.6Q12.68 12.32 15.4 13Q12.68 13.68 12 16.4Q11.32 13.68 8.6 13Q11.32 12.32 12 9.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiSupport
};
