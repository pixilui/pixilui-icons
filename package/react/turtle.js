/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-turtle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-turtle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-turtle .h{animation:pxi-turtle-h 1.15s}@keyframes pxi-turtle-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-5px) scale(.2)}40%{transform:translateX(-5px) scale(.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(.8px,-.6px) scale(1.15)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-turtle .a{animation:pxi-turtle-a 1.15s}@keyframes pxi-turtle-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1,0)}38%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1,1.15)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-turtle .b{animation:pxi-turtle-b 1.15s}@keyframes pxi-turtle-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1,0)}38%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1,1.15)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-turtle .s{animation:pxi-turtle-s 1.15s}@keyframes pxi-turtle-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(2.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateY(3px) scale(1.03,.95)}38%{transform:translateY(3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-.7px)}74%{transform:none}}}.pxi-turtle .h{transform-box:view-box;transform-origin:18px 15px}.pxi-turtle .a{transform-box:view-box;transform-origin:7px 15.75px}.pxi-turtle .b{transform-box:view-box;transform-origin:14px 15.75px}.pxi-turtle .s{transform-box:view-box;transform-origin:11px 18.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTurtle = forwardRef(function IconTurtle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-turtle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-turtle ${className}` : "pxi pxi-turtle",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M3.5 15.75A7.25 7.25 0 0 1 18 15.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.25 15.75L9.5 11.75H12L13.25 15.75M9.5 11.75L8 9.3M12 11.75L13.5 9.3" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M18 15.75H19.25A2.5 2.5 0 0 0 21.75 13.25A2.1 2.1 0 0 0 17.75 12.3" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6 15.75V18.5H8.5V15.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13 15.75V18.5H15.5V15.75" })
        ]
      }
    )
  ] });
});
export {
  IconTurtle
};
