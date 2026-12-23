/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-phone-ringing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-phone-ringing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-ringing .p{animation:pxi-phone-ringing-p 1s}@keyframes pxi-phone-ringing-p{0%{animation-timing-function:ease-in-out}6%{transform:rotate(-9deg);animation-timing-function:ease-in-out}13%{transform:rotate(9deg);animation-timing-function:ease-in-out}20%{transform:rotate(-9deg);animation-timing-function:ease-in-out}27%{transform:rotate(9deg);animation-timing-function:ease-in-out}34%{transform:none}50%{transform:none;animation-timing-function:ease-in-out}56%{transform:rotate(-9deg);animation-timing-function:ease-in-out}63%{transform:rotate(9deg);animation-timing-function:ease-in-out}70%{transform:rotate(-6deg);animation-timing-function:ease-in-out}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-ringing .a{animation:pxi-phone-ringing-a 1s}@keyframes pxi-phone-ringing-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{transform:scale(.3);opacity:0}12%{transform:scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{opacity:1}34%{transform:scale(1.12)}48%{transform:scale(1);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.12)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-ringing .b{animation:pxi-phone-ringing-b 1s}@keyframes pxi-phone-ringing-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{transform:scale(.4);opacity:0}20%{transform:scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{opacity:1}42%{transform:scale(1.08)}52%{transform:scale(1);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.08)}94%{transform:none}}}.pxi-phone-ringing .a{transform-box:view-box;transform-origin:12.5px 11.5px}.pxi-phone-ringing .b{transform-box:view-box;transform-origin:12.5px 11.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPhoneRinging = forwardRef(function IconPhoneRinging2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-phone-ringing", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-phone-ringing ${className}` : "pxi pxi-phone-ringing",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M5 4H7.15A1.75 1.75 0 0 1 8.81 5.2L9.75 8.05A1.75 1.75 0 0 1 9.3 9.85L7.85 11.25A13 13 0 0 0 13.25 16.65L14.65 15.2A1.75 1.75 0 0 1 16.45 14.75L19.3 15.69A1.75 1.75 0 0 1 20.5 17.35V19.5A2 2 0 0 1 18.5 21.5A15.5 15.5 0 0 1 3 6A2 2 0 0 1 5 4Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M13.75 6.25A4.75 4.75 0 0 1 17.75 10.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13.75 2.4A8.6 8.6 0 0 1 21.6 10.25" })
        ]
      }
    )
  ] });
});
export {
  IconPhoneRinging
};
