/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-test-coverage{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-test-coverage *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-coverage .u{animation:pxi-test-coverage-u 1.1s}@keyframes pxi-test-coverage-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.4px) scale(.24,1.1)}30%{transform:translateY(-1.4px) scale(.24,1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(.7px) scale(1.06,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-coverage .l{animation:pxi-test-coverage-l 1.1s}@keyframes pxi-test-coverage-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(2px,-.6px)}32%{transform:translate(2px,-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(-.8px,.5px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-coverage .r{animation:pxi-test-coverage-r 1.1s}@keyframes pxi-test-coverage-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(-2px,-.6px)}32%{transform:translate(-2px,-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(.8px,.5px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-test-coverage .s{animation:pxi-test-coverage-s 1.1s}@keyframes pxi-test-coverage-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(10deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.06)}80%{transform:none}}}.pxi-test-coverage .u{transform-box:view-box;transform-origin:12px 11.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTestCoverage = forwardRef(function IconTestCoverage2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-test-coverage", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-test-coverage ${className}` : "pxi pxi-test-coverage",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "u", children: [
            /* @__PURE__ */ jsx("path", { className: "d", d: "M2.25 11.5A9.75 9.25 0 0 1 21.75 11.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 2.25V1.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M10 15.15L7.68 17.47A0.4 0.4 0 0 0 7.68 18.03L10 20.35" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M13 14.75L11 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M14 15.15L16.32 17.47A0.4 0.4 0 0 1 16.32 18.03L14 20.35" })
        ]
      }
    )
  ] });
});
export {
  IconTestCoverage
};
