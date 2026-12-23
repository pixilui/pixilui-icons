/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-funnel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-funnel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-funnel .a{animation:pxi-funnel-a .85s}@keyframes pxi-funnel-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.03,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(.99,1.03)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-funnel .b{animation:pxi-funnel-b .85s}@keyframes pxi-funnel-b{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(.7px) scale(.84,1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.03,.98)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-funnel .c{animation:pxi-funnel-c .85s}@keyframes pxi-funnel-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(3px) scale(.4,1);opacity:0}19%,38%{transform:translateY(-3.6px) scale(.3,1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{opacity:1}62%{transform:translateY(.9px) scale(1.12,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(-.2px)}}}.pxi-funnel .a{transform-box:view-box;transform-origin:12px 8.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFunnel = forwardRef(function IconFunnel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-funnel", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-funnel ${className}` : "pxi pxi-funnel",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.04 5.18A1.4 1.4 0 0 1 4.34 3.25L19.66 3.25A1.4 1.4 0 0 1 20.96 5.18L19.85 7.88A1 1 0 0 1 18.93 8.5L5.07 8.5A1 1 0 0 1 4.15 7.88Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.05 12.37A1 1 0 0 1 6.98 11L17.02 11A1 1 0 0 1 17.95 12.37L16.75 15.37A1 1 0 0 1 15.82 16L8.18 16A1 1 0 0 1 7.25 15.37Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.25 20H14.75" })
        ]
      }
    )
  ] });
});
export {
  IconFunnel
};
