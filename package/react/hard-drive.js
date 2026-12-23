/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hard-drive{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hard-drive *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hard-drive .l{animation:pxi-hard-drive-l .9s}@keyframes pxi-hard-drive-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(3px) scale(.5,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(-1.2px) scale(.5,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(2px) scale(.7,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hard-drive .d{animation:pxi-hard-drive-d .9s}@keyframes pxi-hard-drive-d{0%{animation-timing-function:steps(1)}10%{transform:scale(2);animation-timing-function:steps(1)}20%{transform:scale(.6);animation-timing-function:steps(1)}30%{transform:scale(2);animation-timing-function:steps(1)}38%{transform:scale(.6);animation-timing-function:steps(1)}46%{transform:scale(2);animation-timing-function:steps(1)}56%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.8)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hard-drive .t{animation:pxi-hard-drive-t .9s}@keyframes pxi-hard-drive-t{0%{animation-timing-function:ease-in-out}12%{transform:translateY(.4px);animation-timing-function:ease-in-out}22%{transform:none;animation-timing-function:ease-in-out}32%{transform:translateY(.4px);animation-timing-function:ease-in-out}42%{transform:none;animation-timing-function:ease-in-out}52%{transform:translateY(.4px);animation-timing-function:ease-in-out}64%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHardDrive = forwardRef(function IconHardDrive2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hard-drive", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hard-drive ${className}` : "pxi pxi-hard-drive",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M2.75 13.5L4.85 6.62A3 3 0 0 1 7.72 4.5L16.28 4.5A3 3 0 0 1 19.15 6.62L21.25 13.5" }),
          /* @__PURE__ */ jsx("path", { d: "M2.5 15.75A3 3 0 0 1 5.5 12.75L18.5 12.75A3 3 0 0 1 21.5 15.75L21.5 17A3 3 0 0 1 18.5 20L5.5 20A3 3 0 0 1 2.5 17Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M17.2 16.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.5 16.4L17.51 16.4" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6.5 16.4H11" })
        ]
      }
    )
  ] });
});
export {
  IconHardDrive
};
