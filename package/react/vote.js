/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-vote{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-vote *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vote .b{animation:pxi-vote-b .9s}@keyframes pxi-vote-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1,1.08);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:scale(1,.04)}42%{transform:scale(1,.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1,1.06)}82%{transform:scale(1,.99)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vote .x{animation:pxi-vote-x .9s}@keyframes pxi-vote-x{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(.7px)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vote .k{animation:pxi-vote-k .9s}@keyframes pxi-vote-k{0%,34%{stroke-dashoffset:0;opacity:1;animation-timing-function:steps(1)}35%,58%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}59%{opacity:1}84%{stroke-dashoffset:0;opacity:1}}}.pxi-vote [pathLength]{stroke-dasharray:1}.pxi-vote .b{transform-box:view-box;transform-origin:12px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVote = forwardRef(function IconVote2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-vote", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-vote ${className}` : "pxi pxi-vote",
        children: [
          /* @__PURE__ */ jsx("path", { className: "x", d: "M5.5 12.75H5A2 2 0 0 0 3.1 14.1L2.75 15.25V18.5A2.75 2.75 0 0 0 5.5 21.25H18.5A2.75 2.75 0 0 0 21.25 18.5V15.25L20.9 14.1A2 2 0 0 0 19 12.75H18.5M2.75 16H21.25" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M6.25 16V5A2.5 2.5 0 0 1 8.75 2.5H15.25A2.5 2.5 0 0 1 17.75 5V16" }),
            /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M9.12 8.41L10.89 10.11A0.4 0.4 0 0 0 11.47 10.08L14.88 5.93" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconVote
};
