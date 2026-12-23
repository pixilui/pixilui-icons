/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-strikethrough{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-strikethrough *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-strikethrough .l{animation:pxi-strikethrough-l .8s}@keyframes pxi-strikethrough-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}29%{opacity:1}50%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-strikethrough .a{animation:pxi-strikethrough-a .8s}@keyframes pxi-strikethrough-a{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(1.3px,-.4px)}76%{transform:translateX(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-strikethrough .b{animation:pxi-strikethrough-b .8s}@keyframes pxi-strikethrough-b{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(-1.3px,.4px)}76%{transform:translateX(.2px)}}}.pxi-strikethrough [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStrikethrough = forwardRef(function IconStrikethrough2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-strikethrough", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-strikethrough ${className}` : "pxi pxi-strikethrough",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M17 7.25C16.6 5 14.7 3.5 12 3.5C9 3.5 7 5.2 7 7.6C7 9.3 8 10.4 9.6 11.2" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.75 16.5C7.1 19 9.2 20.5 12 20.5C15.1 20.5 17.25 18.8 17.25 16.25C17.25 15.4 17 14.8 16.6 14.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M3.25 12H20.75" })
        ]
      }
    )
  ] });
});
export {
  IconStrikethrough
};
