/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-drum{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-drum *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drum .a{animation:pxi-drum-a .95s}@keyframes pxi-drum-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:rotate(40deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:rotate(32deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drum .b{animation:pxi-drum-b .95s}@keyframes pxi-drum-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:rotate(-40deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:rotate(-32deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(-6deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drum .d{animation:pxi-drum-d .95s}@keyframes pxi-drum-d{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.06,.9)}30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scale(1.06,.9)}42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}47%{transform:scale(1.06,.9)}54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}59%{transform:scale(1.05,.92)}74%{transform:none}}}.pxi-drum .a{transform-box:view-box;transform-origin:3.5px 3.5px}.pxi-drum .b{transform-box:view-box;transform-origin:20.5px 3.5px}.pxi-drum .d{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDrum = forwardRef(function IconDrum2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-drum", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-drum ${className}` : "pxi pxi-drum",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "d", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 10.75A9 3.25 0 1 1 21 10.75A9 3.25 0 1 1 3 10.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M3 10.75V17C3 19 7 20.75 12 20.75C17 20.75 21 19 21 17V10.75M8 13.75V20.1M16 13.75V20.1" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M10 10L3.5 3.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14 10L20.5 3.5" })
        ]
      }
    )
  ] });
});
export {
  IconDrum
};
