/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ev-charger{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ev-charger *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ev-charger .p{animation:pxi-ev-charger-p 1.05s}@keyframes pxi-ev-charger-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(.4px)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ev-charger .h{animation:pxi-ev-charger-h 1.05s}@keyframes pxi-ev-charger-h{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{stroke-dashoffset:-1;opacity:1}8.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}42%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ev-charger .b{animation:pxi-ev-charger-b 1.05s}@keyframes pxi-ev-charger-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(-3px) scale(.6);opacity:0}38%{transform:translateY(-5px) scale(1.2);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{opacity:1}56%{transform:scale(1.3);animation-timing-function:ease-in-out}64%{transform:scale(.9);animation-timing-function:ease-in-out}72%{transform:scale(1.15);animation-timing-function:ease-in-out}82%{transform:scale(.97)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ev-charger .c{animation:pxi-ev-charger-c 1.05s}@keyframes pxi-ev-charger-c{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.05,.93)}74%{transform:none}}}.pxi-ev-charger [pathLength]{stroke-dasharray:1}.pxi-ev-charger .b{transform-box:view-box;transform-origin:9px 11.75px}.pxi-ev-charger .c{transform-box:view-box;transform-origin:9px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEvCharger = forwardRef(function IconEvCharger2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ev-charger", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ev-charger ${className}` : "pxi pxi-ev-charger",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M4 21V6.25A3.5 3.5 0 0 1 7.5 2.75H10.5A3.5 3.5 0 0 1 14 6.25V21" }),
          /* @__PURE__ */ jsx("path", { d: "M2.25 21H15.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.75 7.5L7.52 11.3A0.3 0.3 0 0 0 7.77 11.75L10.23 11.75A0.3 0.3 0 0 1 10.48 12.2L8.25 16" }),
          /* @__PURE__ */ jsx("path", { className: "h", pathLength: "1", d: "M14 12.5H15.5A1.75 1.75 0 0 1 17.25 14.25V16.5A1.9 1.9 0 0 0 21.05 16.5V9.5" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M19.25 6.5H22.75M20 6.5V4.5M22 6.5V4.5M19.25 6.5C19.25 8.4 19.9 9.5 21 9.5C22.1 9.5 22.75 8.4 22.75 6.5" })
        ]
      }
    )
  ] });
});
export {
  IconEvCharger
};
