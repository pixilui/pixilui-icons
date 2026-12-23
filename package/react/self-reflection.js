/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-self-reflection{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-self-reflection *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-self-reflection .s{animation:pxi-self-reflection-s 1.1s}@keyframes pxi-self-reflection-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1.8px) scale(1.1,.8);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(-2px) rotate(45deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-2px) rotate(50deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(1px) rotate(90deg) scale(1.08,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:rotate(90deg) none}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-self-reflection .r{animation:pxi-self-reflection-r 1.1s}@keyframes pxi-self-reflection-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-1.6px) scale(1.1,.8);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(1.2px) scale(.7);opacity:.35;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(1.2px) scale(.7);opacity:.35;animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(-.8px) scale(1.1,.9);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-self-reflection .l{animation:pxi-self-reflection-l 1.1s}@keyframes pxi-self-reflection-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:scale(.86,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(1.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(.94,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSelfReflection = forwardRef(function IconSelfReflection2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-self-reflection", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-self-reflection ${className}` : "pxi pxi-self-reflection",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 1.7Q13.18 5.42 16.9 6.6Q13.18 7.78 12 11.5Q10.82 7.78 7.1 6.6Q10.82 5.42 12 1.7Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2.5 13.5H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M8.4 17.2C10.4 17.7 11.6 18.9 12 21.5C12.4 18.9 13.6 17.7 15.6 17.2" })
        ]
      }
    )
  ] });
});
export {
  IconSelfReflection
};
