/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-jailbreak{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-jailbreak *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-jailbreak .l{animation:pxi-jailbreak-l 1.05s}@keyframes pxi-jailbreak-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.05,1)}30%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(1.7,1)}62%{transform:scale(1.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(.8,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-jailbreak .r{animation:pxi-jailbreak-r 1.05s}@keyframes pxi-jailbreak-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.05,1)}30%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(1.7,1)}62%{transform:scale(1.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(.8,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-jailbreak .f{animation:pxi-jailbreak-f 1.05s}@keyframes pxi-jailbreak-f{0%,28%{transform:none;animation-timing-function:ease-in-out}34%{transform:translateX(-.8px);animation-timing-function:ease-in-out}40%{transform:translateX(.8px);animation-timing-function:ease-in-out}46%{transform:translateX(-.8px);animation-timing-function:ease-in-out}52%{transform:translateX(.8px);animation-timing-function:ease-in-out}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-jailbreak .s{animation:pxi-jailbreak-s 1.05s}@keyframes pxi-jailbreak-s{0%,30%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(1.12,1)}62%{transform:scale(1.12,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-jailbreak .l{transform-box:view-box;transform-origin:12px 12px}.pxi-jailbreak .r{transform-box:view-box;transform-origin:12px 12px}.pxi-jailbreak .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconJailbreak = forwardRef(function IconJailbreak2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-jailbreak", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-jailbreak ${className}` : "pxi pxi-jailbreak",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.75 6.5A3.75 3.75 0 0 1 6.5 2.75L17.5 2.75A3.75 3.75 0 0 1 21.25 6.5L21.25 17.5A3.75 3.75 0 0 1 17.5 21.25L6.5 21.25A3.75 3.75 0 0 1 2.75 17.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M7 2.75V21.25M17 2.75V21.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 2.75C12 7 9.9 8.5 9.9 12C9.9 15.5 12 17 12 21.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M12 2.75C12 7 14.1 8.5 14.1 12C14.1 15.5 12 17 12 21.25" })
        ]
      }
    )
  ] });
});
export {
  IconJailbreak
};
