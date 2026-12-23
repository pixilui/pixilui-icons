/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-compact-context{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-compact-context *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compact-context .u{animation:pxi-compact-context-u .95s}@keyframes pxi-compact-context-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(3.4px)}46%{transform:translateY(3.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-.5px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compact-context .d{animation:pxi-compact-context-d .95s}@keyframes pxi-compact-context-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-3.4px)}46%{transform:translateY(-3.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(.5px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compact-context .a{animation:pxi-compact-context-a .95s}@keyframes pxi-compact-context-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(2px) scale(.75,1)}46%{transform:translateY(2px) scale(.75,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-.3px) scale(1.04,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compact-context .b{animation:pxi-compact-context-b .95s}@keyframes pxi-compact-context-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-2px) scale(.75,1)}46%{transform:translateY(-2px) scale(.75,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(.3px) scale(1.04,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compact-context .c{animation:pxi-compact-context-c .95s}@keyframes pxi-compact-context-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.6,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:scale(.3,1)}46%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.1,1)}82%{transform:none}}}.pxi-compact-context .c{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCompactContext = forwardRef(function IconCompactContext2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-compact-context", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-compact-context ${className}` : "pxi pxi-compact-context",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5 9.25H19" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5 14.75H19" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M8.5 2.75L11.59 5.62A0.6 0.6 0 0 0 12.41 5.62L15.5 2.75" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M8.5 21.25L11.59 18.38A0.6 0.6 0 0 1 12.41 18.38L15.5 21.25" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M5 12H13" })
        ]
      }
    )
  ] });
});
export {
  IconCompactContext
};
