/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-trash-restore{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-trash-restore *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trash-restore .l{animation:pxi-trash-restore-l .95s}@keyframes pxi-trash-restore-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-1px) rotate(15deg)}52%{transform:translateY(-1px) rotate(15deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(.6px) rotate(-3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trash-restore .a{animation:pxi-trash-restore-a .95s}@keyframes pxi-trash-restore-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1.8px) scale(1.05,.8);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-9px);opacity:0}39%{transform:translateY(5px) scale(.3);opacity:0}48%{transform:translateY(5px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}76%{transform:translateY(-1.4px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trash-restore .b{animation:pxi-trash-restore-b .95s}@keyframes pxi-trash-restore-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.05,.93);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:scale(.97,1.03)}60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.04,.95)}86%{transform:none}}}.pxi-trash-restore .l{transform-box:view-box;transform-origin:20.75px 6.25px}.pxi-trash-restore .b{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTrashRestore = forwardRef(function IconTrashRestore2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-trash-restore", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-trash-restore ${className}` : "pxi pxi-trash-restore",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5 7.25L5.9 18A3.75 3.75 0 0 0 9.65 21.5H14.35A3.75 3.75 0 0 0 18.1 18L19 7.25" }),
          /* @__PURE__ */ jsx("g", { className: "l", children: /* @__PURE__ */ jsx("path", { d: "M3.25 6.25H20.75M8.75 6.25L9.4 4A2 2 0 0 1 11.3 2.5H12.7A2 2 0 0 1 14.6 4L15.25 6.25" }) }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 17.45L12 11.2M9.25 13.7L11.36 11.59A0.9 0.9 0 0 1 12.64 11.59L14.75 13.7" })
        ]
      }
    )
  ] });
});
export {
  IconTrashRestore
};
