/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-camera{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-camera *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-camera .s{animation:pxi-ai-camera-s .8s}@keyframes pxi-ai-camera-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:rotate(60deg) scale(.1)}28%{transform:rotate(60deg) scale(.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:rotate(180deg) scale(1.5)}74%{transform:rotate(180deg) scale(.92)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-camera .c{animation:pxi-ai-camera-c .8s}@keyframes pxi-ai-camera-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1.4px) scale(1.04,.9)}30%{transform:translateY(1.4px) scale(1.04,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-1.6px) scale(.98,1.04)}72%{transform:translateY(.3px)}88%{transform:none}}}.pxi-ai-camera .c{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiCamera = forwardRef(function IconAiCamera2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-camera", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-camera ${className}` : "pxi pxi-ai-camera",
        children: [
          /* @__PURE__ */ jsx("g", { className: "c", children: /* @__PURE__ */ jsx("path", { d: "M8.2 5.6A2.5 2.5 0 0 1 10.3 4.25H13.7A2.5 2.5 0 0 1 15.8 5.6L16.4 6.75H17.75A4 4 0 0 1 21.75 10.75V16A4 4 0 0 1 17.75 20H6.25A4 4 0 0 1 2.25 16V10.75A4 4 0 0 1 6.25 6.75H7.6Z" }) }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 9.1Q12.96 12.14 16 13.1Q12.96 14.06 12 17.1Q11.04 14.06 8 13.1Q11.04 12.14 12 9.1Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiCamera
};
