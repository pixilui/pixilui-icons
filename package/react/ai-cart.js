/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-cart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-cart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-cart .s{animation:pxi-ai-cart-s 1.05s}@keyframes pxi-ai-cart-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-3px) scale(.4);opacity:0}15%,22%{transform:translateY(-6px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{opacity:1}42%{transform:translateY(3.4px) rotate(45deg) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1.4px) rotate(96deg)}76%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-cart .m{animation:pxi-ai-cart-m 1.05s}@keyframes pxi-ai-cart-m{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(1.2px) scale(1.03,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateX(2.4px) rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateX(-.6px)}95%{transform:none}}}.pxi-ai-cart .m{transform-box:view-box;transform-origin:12px 21px}.pxi-ai-cart .s{transform-box:view-box;transform-origin:12.75px 7px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiCart = forwardRef(function IconAiCart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-cart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-cart ${className}` : "pxi pxi-ai-cart",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M1.75 5H2.6A1.8 1.8 0 0 1 4.36 6.4L5.9 13.7A2.9 2.9 0 0 0 8.75 16H16.4A2.9 2.9 0 0 0 19.2 13.8L20.2 10" }),
            /* @__PURE__ */ jsx("path", { d: "M7.55 20a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M15.35 20a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12.75 2.8Q13.59 6.16 16.95 7Q13.59 7.84 12.75 11.2Q11.91 7.84 8.55 7Q11.91 6.16 12.75 2.8Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiCart
};
