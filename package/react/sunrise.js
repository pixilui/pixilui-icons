/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sunrise{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sunrise *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sunrise .s{animation:pxi-sunrise-s .95s}@keyframes pxi-sunrise-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(2.6px) scale(.85,.1)}28%{transform:translateY(2.6px) scale(.85,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-.4px) scale(1.03,1.14)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sunrise .r{animation:pxi-sunrise-r .95s}@keyframes pxi-sunrise-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.7);opacity:0}15%,42%{transform:scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}70%{transform:scale(1.08)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sunrise .a{animation:pxi-sunrise-a .95s}@keyframes pxi-sunrise-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(-3px);opacity:0}17%,34%{transform:translateY(5px) scale(1,.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}62%{transform:translateY(-1px)}82%{transform:translateY(.1px)}}}.pxi-sunrise .s{transform-box:view-box;transform-origin:12px 16.75px}.pxi-sunrise .r{transform-box:view-box;transform-origin:12px 16.75px}.pxi-sunrise .a{transform-box:view-box;transform-origin:12px 9px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSunrise = forwardRef(function IconSunrise2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sunrise", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sunrise ${className}` : "pxi pxi-sunrise",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M2 20.75H22" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M7.5 16.75A4.5 4.5 0 0 1 16.5 16.75" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2 16.75H4.25M19.75 16.75H22M4.9 9.65L6.35 11.1M19.1 9.65L17.65 11.1" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 9V3M9.5 5.25L12 2.75L14.5 5.25" })
        ]
      }
    )
  ] });
});
export {
  IconSunrise
};
