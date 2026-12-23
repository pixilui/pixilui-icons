/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-handoff{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-handoff *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handoff .a{animation:pxi-handoff-swap .7s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-handoff-swap{to{transform:rotate(-1turn)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-handoff .u{animation:pxi-handoff-u .6s cubic-bezier(.23,1,.32,1)}@keyframes pxi-handoff-u{35%{transform:scale(.9) translateX(-.6px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHandoff = forwardRef(function IconHandoff2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-handoff", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-handoff ${className}` : "pxi pxi-handoff",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "u", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 20.5C3 16.6 6.4 14 11 14" }),
            /* @__PURE__ */ jsx("path", { d: "M6.75 6.75a4.25 4.25 0 1 1 8.5 0a4.25 4.25 0 1 1 -8.5 0Z" })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "a", children: /* @__PURE__ */ jsx("path", { d: "M14 16L21.25 16M19 13.75L21.25 16M21.25 20.25L14 20.25M16.25 22.5L14 20.25" }) })
        ]
      }
    )
  ] });
});
export {
  IconHandoff
};
