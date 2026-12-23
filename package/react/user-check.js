/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-user-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-check .h{animation:pxi-user-check-h .95s}@keyframes pxi-user-check-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(-.4px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-check .b{animation:pxi-user-check-b .95s}@keyframes pxi-user-check-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(1.05,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(1.05,.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-check .k{animation:pxi-user-check-k .95s}@keyframes pxi-user-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,46%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}47%{opacity:1}72%{stroke-dashoffset:0;opacity:1}}}.pxi-user-check [pathLength]{stroke-dasharray:1}.pxi-user-check .b{transform-box:view-box;transform-origin:10.75px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUserCheck = forwardRef(function IconUserCheck2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-user-check", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-user-check ${className}` : "pxi pxi-user-check",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 20.75C2.75 16.8 6.1 14.2 10.75 14.2C11.4 14.2 12 14.25 12.6 14.35" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M14.15 18.4L16.44 20.6A0.4 0.4 0 0 0 17.02 20.57L21.35 15.3" })
        ]
      }
    )
  ] });
});
export {
  IconUserCheck
};
