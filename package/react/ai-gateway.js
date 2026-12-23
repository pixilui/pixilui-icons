/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-gateway{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-gateway *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-gateway .l{animation:pxi-ai-gateway-l 1.1s}@keyframes pxi-ai-gateway-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(-2.8px)}58%{transform:translateX(-2.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(.5px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-gateway .r{animation:pxi-ai-gateway-r 1.1s}@keyframes pxi-ai-gateway-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(2.8px)}58%{transform:translateX(2.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(-.5px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-gateway .s{animation:pxi-ai-gateway-s 1.1s}@keyframes pxi-ai-gateway-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(.85);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-7px) scale(.5);opacity:0}39%{transform:translateY(7px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}70%{transform:translateY(-.8px) rotate(96deg) scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-gateway .s{transform-box:view-box;transform-origin:12px 14.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiGateway = forwardRef(function IconAiGateway2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-gateway", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-gateway ${className}` : "pxi pxi-ai-gateway",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 21.25V11.25A9 9 0 0 1 21 11.25V21.25M1.75 21.25H22.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.25 21.25V11.75A4.75 4.75 0 0 1 9.4 7.8" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M16.75 21.25V11.75A4.75 4.75 0 0 0 14.6 7.8" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 11.25Q12.6 13.65 15 14.25Q12.6 14.85 12 17.25Q11.4 14.85 9 14.25Q11.4 13.65 12 11.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiGateway
};
