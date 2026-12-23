/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-model-switch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-model-switch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model-switch .s{animation:pxi-model-switch-s .85s}@keyframes pxi-model-switch-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateY(5px) scale(.5);opacity:0}27%{transform:translateY(-5px) rotate(-90deg) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}60%{transform:translateY(.8px) rotate(6deg) scale(1.15)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model-switch .u{animation:pxi-model-switch-u .85s}@keyframes pxi-model-switch-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-2px)}32%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(.4px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model-switch .v{animation:pxi-model-switch-v .85s}@keyframes pxi-model-switch-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(2px)}32%{transform:translateY(2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-.4px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model-switch .f{animation:pxi-model-switch-f .85s}@keyframes pxi-model-switch-f{0%,22%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(1px)}56%{transform:translateY(-.4px)}74%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconModelSwitch = forwardRef(function IconModelSwitch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-model-switch", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-model-switch ${className}` : "pxi pxi-model-switch",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M1.75 9.75A4.75 4.75 0 0 1 6.5 5L17.5 5A4.75 4.75 0 0 1 22.25 9.75L22.25 14.25A4.75 4.75 0 0 1 17.5 19L6.5 19A4.75 4.75 0 0 1 1.75 14.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.25 8.4Q9.11 11.14 11.85 12Q9.11 12.86 8.25 15.6Q7.39 12.86 4.65 12Q7.39 11.14 8.25 8.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M15.75 10.4L17.41 8.83A0.5 0.5 0 0 1 18.09 8.83L19.75 10.4" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M15.75 13.6L17.41 15.17A0.5 0.5 0 0 0 18.09 15.17L19.75 13.6" })
        ]
      }
    )
  ] });
});
export {
  IconModelSwitch
};
