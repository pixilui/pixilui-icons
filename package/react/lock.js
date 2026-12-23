/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-lock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-lock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lock .s{animation:pxi-lock-s .85s}@keyframes pxi-lock-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-2.2px)}32%{transform:translateY(-2.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lock .b{animation:pxi-lock-b .85s}@keyframes pxi-lock-b{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(.9px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.2px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lock .k{animation:pxi-lock-k .85s}@keyframes pxi-lock-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-90deg)}54%{transform:rotate(-90deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(6deg)}94%{transform:none}}}.pxi-lock .b{transform-box:view-box;transform-origin:12px 21.75px}.pxi-lock .k{transform-box:view-box;transform-origin:12px 14.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLock = forwardRef(function IconLock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-lock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-lock ${className}` : "pxi pxi-lock",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8 8.75V6.5A4 4 0 0 1 16 6.5V8.75" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.85 14.6a7.15 7.15 0 1 1 14.3 0a7.15 7.15 0 1 1 -14.3 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "k", d: "M12 13.25V16" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconLock
};
