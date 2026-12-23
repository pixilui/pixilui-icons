/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-approve-once{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-approve-once *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-approve-once .k{animation:pxi-approve-once-k 1s}@keyframes pxi-approve-once-k{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}21%{opacity:1}44%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-approve-once .n{animation:pxi-approve-once-n 1s}@keyframes pxi-approve-once-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-3px);opacity:0}44%{transform:translateY(-5px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{opacity:1}62%{transform:translateY(.8px) scale(1.05,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(-.4px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-approve-once .b{animation:pxi-approve-once-b 1s}@keyframes pxi-approve-once-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.95)}24%{transform:scale(.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1.03)}60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(.5px)}84%{transform:none}}}.pxi-approve-once [pathLength]{stroke-dasharray:1}.pxi-approve-once .n{transform-box:view-box;transform-origin:21px 9.25px}.pxi-approve-once .b{transform-box:view-box;transform-origin:9.9px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconApproveOnce = forwardRef(function IconApproveOnce2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-approve-once", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-approve-once ${className}` : "pxi pxi-approve-once",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.25 11A4.5 4.5 0 0 1 6.75 6.5L13 6.5A4.5 4.5 0 0 1 17.5 11L17.5 17.25A4.5 4.5 0 0 1 13 21.75L6.75 21.75A4.5 4.5 0 0 1 2.25 17.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M6.12 14.51L8.54 16.84A0.4 0.4 0 0 0 9.12 16.8L13.68 11.26" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M18.9 4.1L20.6 2.6A.5 .5 0 0 1 21.4 3V9.25" })
        ]
      }
    )
  ] });
});
export {
  IconApproveOnce
};
