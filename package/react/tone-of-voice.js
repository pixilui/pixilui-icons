/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tone-of-voice{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tone-of-voice *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tone-of-voice .m{animation:pxi-tone-of-voice-m 1.1s}@keyframes pxi-tone-of-voice-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(1.6px) scale(1,-.8)}36%{transform:translateY(1.6px) scale(1,-.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-.4px) scale(1.15,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tone-of-voice .b{animation:pxi-tone-of-voice-b 1.1s}@keyframes pxi-tone-of-voice-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(6deg) scale(.98,.94)}36%{transform:rotate(6deg) scale(.98,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-.8px) rotate(-6deg) scale(1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-tone-of-voice .b{transform-box:view-box;transform-origin:4px 21.5px}.pxi-tone-of-voice .m{transform-box:view-box;transform-origin:12px 10.7px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconToneOfVoice = forwardRef(function IconToneOfVoice2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tone-of-voice", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tone-of-voice ${className}` : "pxi pxi-tone-of-voice",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M7.75 9.6A5.2 5.2 0 0 0 16.25 9.6" })
        ]
      }
    )
  ] });
});
export {
  IconToneOfVoice
};
