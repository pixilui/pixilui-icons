/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-alert-dialog{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-alert-dialog *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-alert-dialog .d{animation:pxi-alert-dialog-d 1.05s}@keyframes pxi-alert-dialog-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.03,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-.8px);animation-timing-function:ease-in-out}40%{transform:translateX(-1.2px) rotate(-2deg);animation-timing-function:ease-in-out}48%{transform:translateX(1.2px) rotate(2deg);animation-timing-function:ease-in-out}56%{transform:translateX(-.8px) rotate(-1deg);animation-timing-function:ease-in-out}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-alert-dialog .m{animation:pxi-alert-dialog-m 1.05s}@keyframes pxi-alert-dialog-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-2.5px) scale(1,.2);opacity:0}20%{transform:translateY(-2.5px) scale(1,.2);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{opacity:1}36%{transform:scale(1,1.25);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-alert-dialog .o{animation:pxi-alert-dialog-o 1.05s}@keyframes pxi-alert-dialog-o{0%,26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(1px) scale(1.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-alert-dialog .b{animation:pxi-alert-dialog-b 1.05s}@keyframes pxi-alert-dialog-b{0%,56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1.12,1)}97%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-alert-dialog .a{animation:pxi-alert-dialog-a 1.05s}@keyframes pxi-alert-dialog-a{0%,20%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}}.pxi-alert-dialog .m{transform-box:view-box;transform-origin:12px 6.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAlertDialog = forwardRef(function IconAlertDialog2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-alert-dialog", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-alert-dialog ${className}` : "pxi pxi-alert-dialog",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "d", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 7.25A4.5 4.5 0 0 1 7 2.75L17 2.75A4.5 4.5 0 0 1 21.5 7.25L21.5 12.75A4.5 4.5 0 0 1 17 17.25L7 17.25A4.5 4.5 0 0 1 2.5 12.75Z" }),
            /* @__PURE__ */ jsx("path", { className: "m", d: "M12 6.75V10" }),
            /* @__PURE__ */ jsx("path", { className: "o", d: "M11.7 13.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 13.25L12.01 13.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5.5 21.25H10.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13.75 21.25H18.5" })
        ]
      }
    )
  ] });
});
export {
  IconAlertDialog
};
