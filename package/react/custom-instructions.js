/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-custom-instructions{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-custom-instructions *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-custom-instructions .a{animation:pxi-custom-instructions-a 1.05s}@keyframes pxi-custom-instructions-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(-6px) scale(1.12)}38%{transform:translateX(-6px) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(1px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-custom-instructions .b{animation:pxi-custom-instructions-b 1.05s}@keyframes pxi-custom-instructions-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(6px) scale(1.12)}42%{transform:translateX(6px) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateX(-1px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-custom-instructions .c{animation:pxi-custom-instructions-c 1.05s}@keyframes pxi-custom-instructions-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-custom-instructions .c{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCustomInstructions = forwardRef(function IconCustomInstructions2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-custom-instructions", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-custom-instructions ${className}` : "pxi pxi-custom-instructions",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.25 6.75A4.25 4.25 0 0 1 7.5 2.5L16.5 2.5A4.25 4.25 0 0 1 20.75 6.75L20.75 17.25A4.25 4.25 0 0 1 16.5 21.5L7.5 21.5A4.25 4.25 0 0 1 3.25 17.25Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7.25 7H12.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { d: "M7.25 12H16.75M7.25 16.75H16.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12.3 12a1.7 1.7 0 1 1 3.4 0a1.7 1.7 0 1 1 -3.4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.2 16.75a1.7 1.7 0 1 1 3.4 0a1.7 1.7 0 1 1 -3.4 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconCustomInstructions
};
