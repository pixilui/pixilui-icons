/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-gift{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-gift *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-gift .l{animation:pxi-ai-gift-l .95s}@keyframes pxi-ai-gift-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.8px) scale(1.04,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translate(-1px,-3.4px) rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(-1px,-3px) rotate(-12deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.5px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-gift .s{animation:pxi-ai-gift-s .95s}@keyframes pxi-ai-gift-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(5px) scale(0)}18%{transform:translateY(7px) rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-1.6px) rotate(0deg) scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}74%{transform:translateY(.5px) scale(.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-gift .b{animation:pxi-ai-gift-b .95s}@keyframes pxi-ai-gift-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(.97,1.05)}72%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.03,.95)}92%{transform:none}}}.pxi-ai-gift .l{transform-box:view-box;transform-origin:12px 13px}.pxi-ai-gift .b{transform-box:view-box;transform-origin:12px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiGift = forwardRef(function IconAiGift2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-gift", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-gift ${className}` : "pxi pxi-ai-gift",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5 13V18.25A3 3 0 0 0 8 21.25H16A3 3 0 0 0 19 18.25V13M12 13V21.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M3 10.65A1.4 1.4 0 0 1 4.4 9.25L19.6 9.25A1.4 1.4 0 0 1 21 10.65L21 11.6A1.4 1.4 0 0 1 19.6 13L4.4 13A1.4 1.4 0 0 1 3 11.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 1.2Q12.82 3.78 15.4 4.6Q12.82 5.42 12 8Q11.18 5.42 8.6 4.6Q11.18 3.78 12 1.2Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiGift
};
