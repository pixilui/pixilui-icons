/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-user{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-user *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-user .h{animation:pxi-ai-user-h .85s}@keyframes pxi-ai-user-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(1px,-.6px)}40%{transform:translate(1px,-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(.8px,.9px)}76%{transform:translate(.8px,.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-user .b{animation:pxi-ai-user-b .85s}@keyframes pxi-ai-user-b{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.02,.96)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-user .s{animation:pxi-ai-user-s .85s}@keyframes pxi-ai-user-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:rotate(60deg) scale(0);opacity:1}17%{transform:translate(2px,-14px) rotate(-120deg) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{opacity:1}56%{transform:translateY(1px) rotate(0deg) scale(1.15,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.8px) scale(.98,1.04)}90%{transform:translateY(.1px)}}}.pxi-ai-user .b{transform-box:view-box;transform-origin:10.75px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiUser = forwardRef(function IconAiUser2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-user", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-user ${className}` : "pxi pxi-ai-user",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 20.75C2.75 16.8 6.1 14.2 10.75 14.2C11.4 14.2 12 14.25 12.6 14.35" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18 13.6Q18.91 16.49 21.8 17.4Q18.91 18.31 18 21.2Q17.09 18.31 14.2 17.4Q17.09 16.49 18 13.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiUser
};
