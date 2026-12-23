/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-smart-speaker{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-smart-speaker *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-speaker .s{animation:pxi-smart-speaker-s 1.05s}@keyframes pxi-smart-speaker-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.4px) scale(1.04,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-.8px) scale(.97,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(.3px) scale(1.03,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(-.4px) scale(.98,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-speaker .l{animation:pxi-smart-speaker-l 1.05s}@keyframes pxi-smart-speaker-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:scale(1.25,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(.5,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1.15,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smart-speaker .w{animation:pxi-smart-speaker-w 1.05s}@keyframes pxi-smart-speaker-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:scale(1,1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1,.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1,1.35);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-smart-speaker .s{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSmartSpeaker = forwardRef(function IconSmartSpeaker2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-smart-speaker", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-smart-speaker ${className}` : "pxi pxi-smart-speaker",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M6.25 7.25V17.75C6.25 19.8 8.8 21.5 12 21.5C15.2 21.5 17.75 19.8 17.75 17.75V7.25" }),
            /* @__PURE__ */ jsx("path", { d: "M6.25 7.25A5.75 3 0 1 1 17.75 7.25A5.75 3 0 1 1 6.25 7.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M9.5 15.75H14.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M3.25 10.5V15" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M20.75 10.5V15" })
        ]
      }
    )
  ] });
});
export {
  IconSmartSpeaker
};
