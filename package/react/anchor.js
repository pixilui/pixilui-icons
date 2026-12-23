/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-anchor{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-anchor *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-anchor .a{animation:pxi-anchor-a .95s}@keyframes pxi-anchor-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1.8px) scale(.98,1.02);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(1.4px) rotate(0deg) scale(1.02,.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(.6px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(.2px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(0) rotate(2.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}.pxi-anchor .a{transform-box:view-box;transform-origin:12px 2.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAnchor = forwardRef(function IconAnchor2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-anchor", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-anchor ${className}` : "pxi pxi-anchor",
        children: /* @__PURE__ */ jsxs("g", { className: "a", children: [
          /* @__PURE__ */ jsx("path", { d: "M9.75 4.75a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 7V21.5M8.25 11H15.75M3 13.25A9 8.25 0 0 0 21 13.25" })
        ] })
      }
    )
  ] });
});
export {
  IconAnchor
};
