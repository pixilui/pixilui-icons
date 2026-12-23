/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-user-group{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-group *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-group .a{animation:pxi-user-group-a .95s}@keyframes pxi-user-group-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.05,.92)}28%{transform:scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(.98,1.05)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-group .b{animation:pxi-user-group-b .95s}@keyframes pxi-user-group-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(5px);opacity:0}21%,28%{transform:translateX(6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}58%{transform:translateX(-1.2px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-group .c{animation:pxi-user-group-c .95s}@keyframes pxi-user-group-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(-5px);opacity:0}21%,36%{transform:translateX(-6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateX(1.2px)}86%{transform:none}}}.pxi-user-group .a{transform-box:view-box;transform-origin:12px 19.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconUserGroup = forwardRef(function IconUserGroup2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-user-group", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-user-group ${className}` : "pxi pxi-user-group",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.6 7a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1 -6.8 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M5.9 19.5C5.9 16.2 8.5 14 12 14C15.5 14 18.1 16.2 18.1 19.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.5 4.6A2.7 2.7 0 0 0 4.9 9.7M4.7 13.1C3 13.6 1.9 15 1.9 16.9" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M17.5 4.6A2.7 2.7 0 0 1 19.1 9.7M19.3 13.1C21 13.6 22.1 15 22.1 16.9" })
        ]
      }
    )
  ] });
});
export {
  IconUserGroup
};
