/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-kill-switch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-kill-switch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-kill-switch .k{animation:pxi-kill-switch-k .9s}@keyframes pxi-kill-switch-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-1.8px) scale(1,1.05)}32%{transform:translateY(-1.8px) scale(1,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(3px) scale(1.05,.8)}52%{transform:translateY(3px) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.6px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-kill-switch .b{animation:pxi-kill-switch-b .9s}@keyframes pxi-kill-switch-b{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(.6px) scale(1.04,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}}.pxi-kill-switch .b{transform-box:view-box;transform-origin:12px 21.25px}.pxi-kill-switch .k{transform-box:view-box;transform-origin:12px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconKillSwitch = forwardRef(function IconKillSwitch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-kill-switch", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-kill-switch ${className}` : "pxi pxi-kill-switch",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 21.25H21M4.75 21.25V18.5A2.5 2.5 0 0 1 7.25 16H16.75A2.5 2.5 0 0 1 19.25 18.5V21.25" }),
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.5 16V12.5H15.5V16" }),
            /* @__PURE__ */ jsx("path", { d: "M4.75 10.25A7.25 5.5 0 0 1 19.25 10.25V11A1.5 1.5 0 0 1 17.75 12.5H6.25A1.5 1.5 0 0 1 4.75 11Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconKillSwitch
};
