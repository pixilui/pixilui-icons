/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bug-fix{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bug-fix *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bug-fix .b{animation:pxi-bug-fix-b 1s}@keyframes pxi-bug-fix-b{0%{animation-timing-function:ease-in-out}7%{transform:translateX(-2px) rotate(-14deg);animation-timing-function:ease-in-out}15%{transform:translateX(2px) rotate(14deg);animation-timing-function:ease-in-out}23%{transform:translateX(-1.8px) rotate(-12deg);animation-timing-function:ease-in-out}31%{transform:translateX(1.6px) rotate(10deg);animation-timing-function:ease-in-out}40%{transform:none}52%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(1px) scale(1.12,.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(.99,1.02)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bug-fix .k{animation:pxi-bug-fix-k 1s}@keyframes pxi-bug-fix-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,46%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}47%{opacity:1}64%{stroke-dashoffset:0;opacity:1}}}.pxi-bug-fix [pathLength]{stroke-dasharray:1}.pxi-bug-fix .b{transform-box:view-box;transform-origin:11.25px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBugFix = forwardRef(function IconBugFix2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bug-fix", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bug-fix ${className}` : "pxi pxi-bug-fix",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M10.75 20.75A5.5 5.5 0 0 1 5.5 15.25V12.75A4.5 4.5 0 0 1 10 8.25H12.5A4.5 4.5 0 0 1 16.9 11.75" }),
            /* @__PURE__ */ jsx("path", { d: "M8 8.25A3.25 3.25 0 0 1 14.5 8.25" }),
            /* @__PURE__ */ jsx("path", { d: "M8.7 5.6L6.75 3M13.8 5.6L15.75 3M5.5 11.75L2.4 10M5.5 15.25H2M6 18L3.25 20M16.9 11.5L20 9.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M13.8 17.8L16.09 20A0.4 0.4 0 0 0 16.67 19.97L21 14.7" })
        ]
      }
    )
  ] });
});
export {
  IconBugFix
};
