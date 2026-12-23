/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-credits{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-credits *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-credits .c{animation:pxi-ai-credits-c 1s}@keyframes pxi-ai-credits-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) scale(1.06,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-2px) scale(.06,1)}38%{transform:translateY(-3px) scale(1,1)}50%{transform:translateY(-2px) scale(.06,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(.6px) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(-.4px) scale(.98,1.03)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-credits .s{animation:pxi-ai-credits-s 1s}@keyframes pxi-ai-credits-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(90deg)}60%{transform:rotate(90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(188deg)}96%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}}.pxi-ai-credits .c{transform-box:view-box;transform-origin:12px 12px}.pxi-ai-credits .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiCredits = forwardRef(function IconAiCredits2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-credits", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-credits ${className}` : "pxi pxi-ai-credits",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 7.2Q12.96 11.04 16.8 12Q12.96 12.96 12 16.8Q11.04 12.96 7.2 12Q11.04 11.04 12 7.2Z" })
        ] })
      }
    )
  ] });
});
export {
  IconAiCredits
};
