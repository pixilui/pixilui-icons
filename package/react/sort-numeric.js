/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sort-numeric{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sort-numeric *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sort-numeric .a{animation:pxi-sort-numeric-a .95s}@keyframes pxi-sort-numeric-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(1.2px) scale(1.15,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-1px) rotate(-12deg) scale(.95,1.15);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(.6px) rotate(0deg) scale(1.1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sort-numeric .z{animation:pxi-sort-numeric-z .95s}@keyframes pxi-sort-numeric-z{0%,18%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(1.2px) scale(1.15,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(-3px) rotate(12deg) scale(.95,1.15);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(.6px) rotate(0deg) scale(1.1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sort-numeric .d{animation:pxi-sort-numeric-d .95s}@keyframes pxi-sort-numeric-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-2px) scale(1,.5)}40%{transform:translateY(-2px) scale(1,.5);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.6px) scale(1,1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}}.pxi-sort-numeric .a{transform-box:view-box;transform-origin:6.4px 10px}.pxi-sort-numeric .z{transform-box:view-box;transform-origin:6.4px 20.75px}.pxi-sort-numeric .d{transform-box:view-box;transform-origin:16.5px 3.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSortNumeric = forwardRef(function IconSortNumeric2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sort-numeric", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sort-numeric ${className}` : "pxi pxi-sort-numeric",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.5 4.75L6.75 3.25V10" }),
          /* @__PURE__ */ jsx("path", { className: "z", d: "M4.25 15.6A2 2 0 0 1 8.2 16C8.2 17.6 4.25 18.9 4.25 20.75H8.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M16.5 3.25L16.5 20M12.5 16.5L15.86 19.86A0.9 0.9 0 0 0 17.14 19.86L20.5 16.5" })
        ]
      }
    )
  ] });
});
export {
  IconSortNumeric
};
