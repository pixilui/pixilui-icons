/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-serverless{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-serverless *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-serverless .l{animation:pxi-serverless-l 1s}@keyframes pxi-serverless-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(1.04,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-2.6px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.8px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.3px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-serverless .b{animation:pxi-serverless-b 1s}@keyframes pxi-serverless-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-6deg)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-serverless .a{animation:pxi-serverless-a 1s}@keyframes pxi-serverless-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(2deg)}78%{transform:none}}}.pxi-serverless .b{transform-box:view-box;transform-origin:12px 9.4px}.pxi-serverless .a{transform-box:view-box;transform-origin:10.5px 5px}.pxi-serverless .l{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconServerless = forwardRef(function IconServerless2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-serverless", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-serverless ${className}` : "pxi pxi-serverless",
        children: /* @__PURE__ */ jsxs("g", { className: "l", children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.75 3.75H8.4A2.2 2.2 0 0 1 10.4 5L16.4 18.6A2.6 2.6 0 0 0 18.8 20.25H19.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 9.4L6 20.25" })
        ] })
      }
    )
  ] });
});
export {
  IconServerless
};
