/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-test{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-test *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test .t{animation:pxi-test-t .9s}@keyframes pxi-test-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(-1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test .l{animation:pxi-test-l .9s}@keyframes pxi-test-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:rotate(2deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test .b{animation:pxi-test-b .7s calc(var(--i)*110ms)}@keyframes pxi-test-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(-3px) scale(1.5);opacity:0}23%,46%{transform:translate(4px,5px) scale(0);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}80%{transform:translateY(-.5px) scale(1.3)}92%{transform:none}}}.pxi-test .t{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTest = forwardRef(function IconTest2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-test", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-test ${className}` : "pxi pxi-test",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.84 1.91L6.4 15.73A3.5 3.5 0 0 0 12.74 18.69L19.19 4.87M11.26 1.17L20.77 5.61" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M8.72 10.75L15.07 13.71" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M3.95 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4.25 6.25L4.26 6.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M6.2 2.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.5 2.9L6.51 2.9" })
        ]
      }
    )
  ] });
});
export {
  IconTest
};
