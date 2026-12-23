/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-grounding{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-grounding *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-grounding .s{animation:pxi-grounding-s 1.05s}@keyframes pxi-grounding-s{0%{animation-timing-function:ease-in-out}8%{transform:translateX(-1px) rotate(-10deg);animation-timing-function:ease-in-out}16%{transform:translateX(1px) rotate(10deg);animation-timing-function:ease-in-out}24%{transform:translateX(-1px) rotate(-10deg);animation-timing-function:ease-in-out}32%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(90deg) scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-grounding .w{animation:pxi-grounding-w 1.05s}@keyframes pxi-grounding-w{0%,24%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:scale(1,1.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-grounding .a{animation:pxi-grounding-a 1.05s}@keyframes pxi-grounding-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.1,1)}34%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.1,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-grounding .b{animation:pxi-grounding-b 1.05s}@keyframes pxi-grounding-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.1,1)}42%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.14,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-grounding .c{animation:pxi-grounding-c 1.05s}@keyframes pxi-grounding-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.1,1)}50%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.3,1)}90%{transform:none}}}.pxi-grounding .w{transform-box:view-box;transform-origin:12px 11.5px}.pxi-grounding .s{transform-box:view-box;transform-origin:12px 6.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGrounding = forwardRef(function IconGrounding2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-grounding", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-grounding ${className}` : "pxi pxi-grounding",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 1.85Q12.88 5.37 16.4 6.25Q12.88 7.13 12 10.65Q11.12 7.13 7.6 6.25Q11.12 5.37 12 1.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M12 11.5V14.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.5 14.75H19.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.5 18H16.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M10.4 21.25H13.6" })
        ]
      }
    )
  ] });
});
export {
  IconGrounding
};
