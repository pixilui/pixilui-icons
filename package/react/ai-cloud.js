/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-cloud{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-cloud *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-cloud .c{animation:pxi-ai-cloud-c .9s}@keyframes pxi-ai-cloud-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-1.8px) scale(1.02,.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(1.6px) scale(.99,1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateX(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-cloud .s{animation:pxi-ai-cloud-s .9s}@keyframes pxi-ai-cloud-s{0%,8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(-2.4px) rotate(-30deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(2px) rotate(60deg) scale(1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:translateX(-.4px) rotate(92deg) scale(.98)}100%{transform:rotate(90deg)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiCloud = forwardRef(function IconAiCloud2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-cloud", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-cloud ${className}` : "pxi pxi-ai-cloud",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7 18.75A4.75 4.75 0 0 1 6.4 9.3A5.9 5.9 0 0 1 17.9 10.1A4.35 4.35 0 0 1 17.25 18.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 9.9Q12.84 12.56 15.5 13.4Q12.84 14.24 12 16.9Q11.16 14.24 8.5 13.4Q11.16 12.56 12 9.9Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiCloud
};
