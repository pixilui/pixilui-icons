/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-briefcase{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-briefcase *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-briefcase .h{animation:pxi-briefcase-h .85s}@keyframes pxi-briefcase-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1.6px) scale(.98,1.1)}40%{transform:translateY(-2.8px)}48%{transform:translateY(-2.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-briefcase .c{animation:pxi-briefcase-c .85s}@keyframes pxi-briefcase-c{0%,8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateY(-2px) rotate(-3deg)}48%{transform:translateY(-2px) rotate(-2deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(.5px) rotate(0deg) scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-briefcase .f{animation:pxi-briefcase-f .85s}@keyframes pxi-briefcase-f{0%,56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1,1.35)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-briefcase .k{animation:pxi-briefcase-k .85s}@keyframes pxi-briefcase-k{0%,56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(1px)}86%{transform:none}}}.pxi-briefcase .c{transform-box:view-box;transform-origin:12px 20.5px}.pxi-briefcase .h{transform-box:view-box;transform-origin:12px 7px}.pxi-briefcase .f{transform-box:view-box;transform-origin:12px 11.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBriefcase = forwardRef(function IconBriefcase2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-briefcase", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-briefcase ${className}` : "pxi pxi-briefcase",
        children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M8 7V6A2.75 2.75 0 0 1 10.75 3.25H13.25A2.75 2.75 0 0 1 16 6V7" }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 11.25A4.25 4.25 0 0 1 6.5 7L17.5 7A4.25 4.25 0 0 1 21.75 11.25L21.75 16.25A4.25 4.25 0 0 1 17.5 20.5L6.5 20.5A4.25 4.25 0 0 1 2.25 16.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 11.75C5.5 13.4 8.6 14 12 14C15.4 14 18.5 13.4 21.5 11.75" }),
            /* @__PURE__ */ jsx("path", { className: "k", d: "M12 12.75V15.25" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconBriefcase
};
