/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-voicemail{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-voicemail *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voicemail .a{animation:pxi-voicemail-a .9s}@keyframes pxi-voicemail-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:scale(1.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voicemail .b{animation:pxi-voicemail-b .9s}@keyframes pxi-voicemail-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voicemail .l{animation:pxi-voicemail-l .9s}@keyframes pxi-voicemail-l{0%{animation-timing-function:ease-in-out}12%{transform:translateY(.4px);animation-timing-function:ease-in-out}24%{transform:translateY(-.3px);animation-timing-function:ease-in-out}36%{transform:translateY(.4px);animation-timing-function:ease-in-out}48%{transform:translateY(-.3px);animation-timing-function:ease-in-out}60%{transform:translateY(.2px);animation-timing-function:ease-in-out}74%{transform:none}}}.pxi-voicemail .a{transform-box:view-box;transform-origin:6.75px 16px}.pxi-voicemail .b{transform-box:view-box;transform-origin:17.25px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVoicemail = forwardRef(function IconVoicemail2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-voicemail", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-voicemail ${className}` : "pxi pxi-voicemail",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.75 12a4 4 0 1 1 8 0a4 4 0 1 1 -8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13.25 12a4 4 0 1 1 8 0a4 4 0 1 1 -8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6.75 16H17.25" })
        ]
      }
    )
  ] });
});
export {
  IconVoicemail
};
