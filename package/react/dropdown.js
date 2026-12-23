/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dropdown{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dropdown *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dropdown .m{animation:pxi-dropdown-m .95s}@keyframes pxi-dropdown-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(-3px) scale(1,.05);opacity:0}30%{transform:translateY(-3px) scale(1,.05);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}56%{transform:translateY(.4px) scale(1,1.12)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dropdown .c{animation:pxi-dropdown-c .95s}@keyframes pxi-dropdown-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-180deg)}30%{transform:rotate(-180deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(12deg)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dropdown .a{animation:pxi-dropdown-a .95s}@keyframes pxi-dropdown-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-2px);opacity:0}42%{transform:translate(-3px,-3px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}64%{transform:translateX(.8px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dropdown .b{animation:pxi-dropdown-b .95s}@keyframes pxi-dropdown-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-2px);opacity:0}50%{transform:translate(-3px,-3px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}74%{transform:translateX(.8px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dropdown .f{animation:pxi-dropdown-f .95s}@keyframes pxi-dropdown-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(.8px) scale(.98)}30%{transform:translateY(.8px) scale(.98);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-.4px)}68%{transform:none}}}.pxi-dropdown .m{transform-box:view-box;transform-origin:12px 12.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDropdown = forwardRef(function IconDropdown2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dropdown", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-dropdown ${className}` : "pxi pxi-dropdown",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 5.5A2.75 2.75 0 0 1 5.25 2.75L18.75 2.75A2.75 2.75 0 0 1 21.5 5.5L21.5 6.5A2.75 2.75 0 0 1 18.75 9.25L5.25 9.25A2.75 2.75 0 0 1 2.5 6.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M15 5.2L16.47 6.63A0.4 0.4 0 0 0 17.03 6.63L18.5 5.2" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M4.25 12.75V17.75A3.5 3.5 0 0 0 7.75 21.25H16.25A3.5 3.5 0 0 0 19.75 17.75V12.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8 13.25H16" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8 17.25H13" })
        ]
      }
    )
  ] });
});
export {
  IconDropdown
};
