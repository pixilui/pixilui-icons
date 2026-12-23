/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-attention{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-attention *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-attention .q{animation:pxi-attention-q 1.2s}@keyframes pxi-attention-q{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1.19)}66%{transform:scale(1.16);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-attention .x{animation:pxi-attention-x 1.2s}@keyframes pxi-attention-x{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}32%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-attention .y{animation:pxi-attention-y 1.2s}@keyframes pxi-attention-y{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-attention .z{animation:pxi-attention-z 1.2s}@keyframes pxi-attention-z{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,36%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}37%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-attention .c{animation:pxi-attention-c 1.2s}@keyframes pxi-attention-c{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:scale(1.2)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-attention .b{animation:pxi-attention-b 1.2s}@keyframes pxi-attention-b{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.2)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-attention .a{animation:pxi-attention-a 1.2s}@keyframes pxi-attention-a{0%,58%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.2)}88%{transform:none}}}.pxi-attention [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAttention = forwardRef(function IconAttention2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-attention", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-attention ${className}` : "pxi pxi-attention",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2 18.5a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.4 18.5a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M12.8 18.5a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "q", d: "M18.2 18.5a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "x", pathLength: "1", d: "M20.1 14C20.1 11 14.7 11 14.7 14" }),
          /* @__PURE__ */ jsx("path", { className: "y", pathLength: "1", d: "M20.1 14C20.1 7 9.3 7 9.3 14" }),
          /* @__PURE__ */ jsx("path", { className: "z", pathLength: "1", d: "M20.1 14C20.1 2 3.9 2 3.9 14" })
        ]
      }
    )
  ] });
});
export {
  IconAttention
};
