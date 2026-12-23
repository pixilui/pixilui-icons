/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-union{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-union *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-union .a{animation:pxi-union-a .9s}@keyframes pxi-union-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-1.8px,-1.8px) rotate(-7deg)}34%{transform:translate(-1.8px,-1.8px) rotate(-7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translate(1.6px,1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translate(-.4px,-.4px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-union .b{animation:pxi-union-b .9s}@keyframes pxi-union-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(1.8px,1.8px) rotate(-7deg)}34%{transform:translate(1.8px,1.8px) rotate(-7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translate(-1.6px,-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translate(.4px,.4px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-union .s{animation:pxi-union-s .9s}@keyframes pxi-union-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(0)}46%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(6deg) scale(1.19)}88%{transform:none}}}.pxi-union .s{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUnion = forwardRef(function IconUnion2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-union", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-union ${className}` : "pxi pxi-union",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M15.5 8.5V6.5A4 4 0 0 0 11.5 2.5H6.5A4 4 0 0 0 2.5 6.5V11.5A4 4 0 0 0 6.5 15.5H8.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.5 15.5V17.5A4 4 0 0 0 12.5 21.5H17.5A4 4 0 0 0 21.5 17.5V12.5A4 4 0 0 0 17.5 8.5H15.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 9.75L12 14.25M9.75 12L14.25 12" })
        ]
      }
    )
  ] });
});
export {
  IconUnion
};
