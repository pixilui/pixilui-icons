/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-writing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-writing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-writing .e{animation:pxi-ai-writing-e 1s}@keyframes pxi-ai-writing-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(-6px,2.6px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-4px,1.4px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translate(-2.6px,2.6px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translate(-.6px,1.4px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(2px,2.4px) rotate(4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(-.6px) rotate(-2deg)}98%{transform:translateY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-writing .l{animation:pxi-ai-writing-l 1s}@keyframes pxi-ai-writing-l{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-writing .s{animation:pxi-ai-writing-s 1s}@keyframes pxi-ai-writing-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(0)}60%{transform:rotate(-120deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(8deg) scale(1.3)}96%{transform:scale(.98)}}}.pxi-ai-writing [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiWriting = forwardRef(function IconAiWriting2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-writing", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-writing ${className}` : "pxi pxi-ai-writing",
        children: [
          /* @__PURE__ */ jsx("path", { className: "e", d: "M15.94 4.37A1.4 1.4 0 0 1 17.92 4.37L19.03 5.48A1.4 1.4 0 0 1 19.03 7.46L13.12 13.37A0.5 0.5 0 0 1 12.91 13.49L9.58 14.44A0.5 0.5 0 0 1 8.96 13.82L9.91 10.49A0.5 0.5 0 0 1 10.03 10.28Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M3 21H12.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18.5 15.4Q19.27 17.83 21.7 18.6Q19.27 19.37 18.5 21.8Q17.73 19.37 15.3 18.6Q17.73 17.83 18.5 15.4Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiWriting
};
