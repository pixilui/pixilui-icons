/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-find-replace{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-find-replace *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-find-replace .a{animation:pxi-find-replace-a .95s}@keyframes pxi-find-replace-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) scale(1.08,.88);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-7px) rotate(-30deg);opacity:0}33%{transform:translateY(4px) scale(.4);opacity:0}56%{transform:translateY(4px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{opacity:1}82%{transform:translateY(-.7px) scale(1.05)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-find-replace .b{animation:pxi-find-replace-b .95s}@keyframes pxi-find-replace-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.3);opacity:0}15%,38%{transform:translateY(-9px) rotate(25deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{opacity:1}56%{transform:translateY(.8px) rotate(0deg) scale(1.15,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-find-replace .c{animation:pxi-find-replace-c .95s}@keyframes pxi-find-replace-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translate(-2px,-3px) scale(.4);opacity:0}19%,28%{transform:translate(-3px,-3px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}54%{transform:translate(.8px,1.2px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-find-replace .d{animation:pxi-find-replace-d .95s}@keyframes pxi-find-replace-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translate(2px,3px) scale(.4);opacity:0}19%,52%{transform:translate(3px,3px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{opacity:1}78%{transform:translate(-.8px,-1.2px)}94%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFindReplace = forwardRef(function IconFindReplace2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-find-replace", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-find-replace ${className}` : "pxi pxi-find-replace",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.7 10.25L6.54 3.79A0.5 0.5 0 0 1 7.46 3.79L10.3 10.25M4.82 7.7H9.18" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14 21V13.75H16.75A1.8 1.8 0 0 1 16.75 17.35H14H17.2A1.82 1.82 0 0 1 17.2 21Z" }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M14.5 5H16A3 3 0 0 1 19 8V9.75" }),
            /* @__PURE__ */ jsx("path", { d: "M16.75 8L18.65 9.9A0.5 0.5 0 0 0 19.35 9.9L21.25 8" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "d", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.5 19H8A3 3 0 0 1 5 16V14.75" }),
            /* @__PURE__ */ jsx("path", { d: "M2.75 16.25L4.65 14.35A0.5 0.5 0 0 1 5.35 14.35L7.25 16.25" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconFindReplace
};
