/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-sketch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-sketch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-sketch .w{animation:pxi-ai-sketch-w 1.15s}@keyframes pxi-ai-sketch-w{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}23%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-sketch .s{animation:pxi-ai-sketch-s 1.15s}@keyframes pxi-ai-sketch-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}50%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(8deg) scale(1.15)}92%{transform:none}}}.pxi-ai-sketch [pathLength]{stroke-dasharray:1}.pxi-ai-sketch .s{transform-box:view-box;transform-origin:17px 7px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiSketch = forwardRef(function IconAiSketch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-sketch", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-sketch ${className}` : "pxi pxi-ai-sketch",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", d: "M2.5 18.5C3.5 9.5 9.75 5.5 9.75 10.5C9.75 14.5 5.5 17 7.75 19.25C10 21.5 12 15.25 15.25 16.5C17 17.2 16.75 19.75 20.5 19.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17 2.4Q17.92 6.08 21.6 7Q17.92 7.92 17 11.6Q16.08 7.92 12.4 7Q16.08 6.08 17 2.4Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiSketch
};
