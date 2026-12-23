/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-token-limit{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-token-limit *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-token-limit .n{animation:pxi-token-limit-n 1s}@keyframes pxi-token-limit-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-130deg)}28%{transform:rotate(-130deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-3deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-token-limit .g{animation:pxi-token-limit-g 1s}@keyframes pxi-token-limit-g{0%,48%{transform:none;animation-timing-function:ease-in-out}54%{transform:translateX(1px) rotate(3deg);animation-timing-function:ease-in-out}62%{transform:translateX(-.7px) rotate(-2deg);animation-timing-function:ease-in-out}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-token-limit .b{animation:pxi-token-limit-b 1s}@keyframes pxi-token-limit-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.1,1)}28%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:scale(1.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1)}}}.pxi-token-limit .n{transform-box:view-box;transform-origin:12px 13.25px}.pxi-token-limit .g{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTokenLimit = forwardRef(function IconTokenLimit2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-token-limit", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-token-limit ${className}` : "pxi pxi-token-limit",
        children: [
          /* @__PURE__ */ jsx("path", { className: "g", d: "M4.6 18.75A9.25 9.25 0 1 1 19.4 18.75" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M12 13.25L16.8 8.45" }),
          /* @__PURE__ */ jsx("path", { d: "M10.9 13.25a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8 21H16" })
        ]
      }
    )
  ] });
});
export {
  IconTokenLimit
};
