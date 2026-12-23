/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-emoji-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-emoji-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-emoji-add .f{animation:pxi-emoji-add-f 1.05s}@keyframes pxi-emoji-add-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(.6px) rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(-.4px) rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-4deg)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-emoji-add .m{animation:pxi-emoji-add-m 1.05s}@keyframes pxi-emoji-add-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.5,.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1.1,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-emoji-add .e{animation:pxi-emoji-add-e 1.05s}@keyframes pxi-emoji-add-e{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1,.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-emoji-add .p{animation:pxi-emoji-add-p 1.05s}@keyframes pxi-emoji-add-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-90deg) scale(.4)}28%{transform:rotate(-90deg) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(8deg) scale(1.14)}74%{transform:none}}}.pxi-emoji-add .f{transform-box:view-box;transform-origin:10.75px 13.25px}.pxi-emoji-add .p{transform-box:view-box;transform-origin:18.75px 5.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEmojiAdd = forwardRef(function IconEmojiAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-emoji-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-emoji-add ${className}` : "pxi pxi-emoji-add",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M19.24 13.55A8.5 8.5 0 1 1 10.45 4.76" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8 11V12M13.5 11V12" }),
            /* @__PURE__ */ jsx("path", { className: "m", d: "M7.25 15.75A4.2 4.2 0 0 0 14.25 15.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M18.75 2.25L18.75 8.25M15.75 5.25L21.75 5.25" })
        ]
      }
    )
  ] });
});
export {
  IconEmojiAdd
};
