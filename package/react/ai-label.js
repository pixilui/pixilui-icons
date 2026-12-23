/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-label{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-label *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-label .b{animation:pxi-ai-label-b .95s}@keyframes pxi-ai-label-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-2.4px) rotate(-7deg) scale(1.05)}34%{transform:translateY(-2.4px) rotate(-7deg) scale(1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(.8px) scale(1.07,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-.3px) scale(.98,1.03)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-label .a{animation:pxi-ai-label-a .95s}@keyframes pxi-ai-label-a{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(.9,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.05,1.1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-label .i{animation:pxi-ai-label-i .95s}@keyframes pxi-ai-label-i{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1,1.2)}94%{transform:none}}}.pxi-ai-label .a{transform-box:view-box;transform-origin:10px 15.25px}.pxi-ai-label .i{transform-box:view-box;transform-origin:16.75px 15.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiLabel = forwardRef(function IconAiLabel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-label", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-ai-label ${className}` : "pxi pxi-ai-label",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M2 10.5A5 5 0 0 1 7 5.5L17 5.5A5 5 0 0 1 22 10.5L22 13.5A5 5 0 0 1 17 18.5L7 18.5A5 5 0 0 1 2 13.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.75 15.25L9.9 8.75L13.05 15.25M7.95 13H11.85" }),
          /* @__PURE__ */ jsx("path", { className: "i", d: "M16.75 8.75V15.25" })
        ] })
      }
    )
  ] });
});
export {
  IconAiLabel
};
