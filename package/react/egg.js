/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-egg{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-egg *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-egg .e{animation:pxi-egg-e 1.15s}@keyframes pxi-egg-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.08,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(.98,1.02)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-egg .c{animation:pxi-egg-c 1.15s}@keyframes pxi-egg-c{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{stroke-dashoffset:-1;opacity:1}8.1%,58%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}59%{opacity:1}72%{stroke-dashoffset:0;opacity:1}}}.pxi-egg [pathLength]{stroke-dasharray:1}.pxi-egg .e{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEgg = forwardRef(function IconEgg2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-egg", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-egg ${className}` : "pxi pxi-egg",
        children: /* @__PURE__ */ jsxs("g", { className: "e", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 2.5C7.9 2.5 4.75 9 4.75 14.25A7.25 7.25 0 0 0 19.25 14.25C19.25 9 16.1 2.5 12 2.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M7.75 12.5L10 14.5L12 12L14 14.5L16.25 12.5" })
        ] })
      }
    )
  ] });
});
export {
  IconEgg
};
