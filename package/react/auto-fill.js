/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-auto-fill{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-auto-fill *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-auto-fill .l{animation:pxi-auto-fill-l .7s calc(var(--i)*170ms)}@keyframes pxi-auto-fill-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0,1)}30%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.12,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-auto-fill .f{animation:pxi-auto-fill-f .7s calc(var(--i)*170ms)}@keyframes pxi-auto-fill-f{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(.8px) scale(1.03,.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.4px) scale(1,1.07)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-auto-fill .k{animation:pxi-auto-fill-k 1.1s}@keyframes pxi-auto-fill-k{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,54%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{opacity:1}80%{stroke-dashoffset:0;opacity:1}}}.pxi-auto-fill [pathLength]{stroke-dasharray:1}.pxi-auto-fill .l{transform-box:view-box;transform-origin:5.75px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAutoFill = forwardRef(function IconAutoFill2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-auto-fill", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-auto-fill ${className}` : "pxi pxi-auto-fill",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "0" }, d: "M2.25 5.65A2.4 2.4 0 0 1 4.65 3.25L19.35 3.25A2.4 2.4 0 0 1 21.75 5.65L21.75 7.85A2.4 2.4 0 0 1 19.35 10.25L4.65 10.25A2.4 2.4 0 0 1 2.25 7.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "1" }, d: "M2.25 16.15A2.4 2.4 0 0 1 4.65 13.75L11.85 13.75A2.4 2.4 0 0 1 14.25 16.15L14.25 18.35A2.4 2.4 0 0 1 11.85 20.75L4.65 20.75A2.4 2.4 0 0 1 2.25 18.35Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M5.75 6.75H13.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M5.75 17.25H10.5" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M16.41 17.54L17.97 19.04A0.4 0.4 0 0 0 18.55 19.01L21.59 15.31" })
        ]
      }
    )
  ] });
});
export {
  IconAutoFill
};
