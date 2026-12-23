/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-checklist{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-checklist *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-checklist .k{animation:pxi-checklist-k .65s calc(var(--i)*170ms)}@keyframes pxi-checklist-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}25%{opacity:1}58%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-checklist .l{animation:pxi-checklist-l .65s calc(var(--i)*170ms)}@keyframes pxi-checklist-l{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1.3px) scale(.92,1)}82%{transform:translateX(-.2px)}}}.pxi-checklist [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChecklist = forwardRef(function IconChecklist2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-checklist", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-checklist ${className}` : "pxi pxi-checklist",
        children: [
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", style: { "--i": "0" }, d: "M2.75 6L4.29 7.58A0.4 0.4 0 0 0 4.88 7.56L8.25 3.6" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M12 6L21.25 6" }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", style: { "--i": "1" }, d: "M2.75 17.5L4.29 19.08A0.4 0.4 0 0 0 4.88 19.06L8.25 15.1" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M12 17.5L21.25 17.5" })
        ]
      }
    )
  ] });
});
export {
  IconChecklist
};
