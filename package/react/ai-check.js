/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-check .k{animation:pxi-ai-check-k .95s}@keyframes pxi-ai-check-k{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,44%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{opacity:1}70%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-check .s{animation:pxi-ai-check-s .95s}@keyframes pxi-ai-check-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-18deg) scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(100deg) scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(87deg)}90%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-check [pathLength]{stroke-dasharray:1}.pxi-ai-check .s{transform-box:view-box;transform-origin:10px 10.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiCheck = forwardRef(function IconAiCheck2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-check", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-check ${className}` : "pxi pxi-ai-check",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M10 2C11.7 7.6 13 8.9 18.5 10.6C13 12.3 11.7 13.6 10 19.2C8.3 13.6 7 12.3 1.5 10.6C7 8.9 8.3 7.6 10 2Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M14.68 18.59L16.84 20.67A0.4 0.4 0 0 0 17.42 20.63L21.52 15.64" })
        ]
      }
    )
  ] });
});
export {
  IconAiCheck
};
