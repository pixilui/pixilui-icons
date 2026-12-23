/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-add .p{animation:pxi-ai-add-p .9s}@keyframes pxi-ai-add-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-90deg) scale(.2)}26%{transform:rotate(-90deg) scale(.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:rotate(8deg) scale(1.15)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-add .s{animation:pxi-ai-add-s .9s}@keyframes pxi-ai-add-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.78)}30%{transform:scale(.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(6deg) scale(1.08)}78%{transform:rotate(-1deg)}92%{transform:none}}}.pxi-ai-add .s{transform-box:view-box;transform-origin:10.25px 13.25px}.pxi-ai-add .p{transform-box:view-box;transform-origin:18.9px 5.1px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiAdd = forwardRef(function IconAiAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-add ${className}` : "pxi pxi-ai-add",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M10.25 4.5C12 10.2 13.3 11.5 19 13.25C13.3 15 12 16.3 10.25 22C8.5 16.3 7.2 15 1.5 13.25C7.2 11.5 8.5 10.2 10.25 4.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M18.9 2.2L18.9 8M16 5.1L21.8 5.1" })
        ]
      }
    )
  ] });
});
export {
  IconAiAdd
};
