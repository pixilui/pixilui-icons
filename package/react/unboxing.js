/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-unboxing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-unboxing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-unboxing .s{animation:pxi-unboxing-s 1.05s}@keyframes pxi-unboxing-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(7px) scale(.3);opacity:0}34%{transform:translateY(9px) rotate(-60deg) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}60%{transform:translateY(-1px) rotate(10deg) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(.4px) rotate(-3deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-unboxing .l{animation:pxi-unboxing-l 1.05s}@keyframes pxi-unboxing-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(-1px) rotate(40deg)}32%{transform:translateY(-1px) rotate(40deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:rotate(-14deg)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-unboxing .r{animation:pxi-unboxing-r 1.05s}@keyframes pxi-unboxing-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(-1px) rotate(-40deg)}32%{transform:translateY(-1px) rotate(-40deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:rotate(14deg)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-unboxing .b{animation:pxi-unboxing-b 1.05s}@keyframes pxi-unboxing-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.6px) scale(1.05,.9)}32%{transform:scale(1.08,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.97,1.05)}74%{transform:none}}}.pxi-unboxing .l{transform-box:view-box;transform-origin:12px 13px}.pxi-unboxing .r{transform-box:view-box;transform-origin:12px 13px}.pxi-unboxing .b{transform-box:view-box;transform-origin:12px 21.5px}.pxi-unboxing .s{transform-box:view-box;transform-origin:12px 5.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUnboxing = forwardRef(function IconUnboxing2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-unboxing", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-unboxing ${className}` : "pxi pxi-unboxing",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4.25 13V18A3.5 3.5 0 0 0 7.75 21.5H16.25A3.5 3.5 0 0 0 19.75 18V13" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 13L9.75 16.25L2.25 14.5L4.25 11.5" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M12 13L14.25 16.25L21.75 14.5L19.75 11.5" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M4.25 11.5L12 13L19.75 11.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M11.63 2.55A0.4 0.4 0 0 1 12.37 2.55L12.96 3.94A0.15 0.15 0 0 0 13.09 4.03L14.59 4.17A0.4 0.4 0 0 1 14.82 4.87L13.68 5.87A0.15 0.15 0 0 0 13.64 6.01L13.97 7.49A0.4 0.4 0 0 1 13.37 7.92L12.08 7.15A0.15 0.15 0 0 0 11.92 7.15L10.63 7.92A0.4 0.4 0 0 1 10.03 7.49L10.36 6.01A0.15 0.15 0 0 0 10.32 5.87L9.18 4.87A0.4 0.4 0 0 1 9.41 4.17L10.91 4.03A0.15 0.15 0 0 0 11.04 3.94Z" })
        ]
      }
    )
  ] });
});
export {
  IconUnboxing
};
