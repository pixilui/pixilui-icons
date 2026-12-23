/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-turing-test{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-turing-test *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-turing-test .f{animation:pxi-turing-test-f 1.15s}@keyframes pxi-turing-test-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-2deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-turing-test .e{animation:pxi-turing-test-e 1.15s}@keyframes pxi-turing-test-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.2)}34%{transform:scale(1.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(2,.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1.19);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-turing-test .r{animation:pxi-turing-test-r 1.15s}@keyframes pxi-turing-test-r{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-1px) scale(1.3,1)}64%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-turing-test .l{animation:pxi-turing-test-l 1.15s}@keyframes pxi-turing-test-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(1,1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-turing-test .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTuringTest = forwardRef(function IconTuringTest2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-turing-test", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-turing-test ${className}` : "pxi pxi-turing-test",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 2.75A9.25 9.25 0 0 0 12 21.25" }),
          /* @__PURE__ */ jsx("path", { d: "M12 2.75H17A4.25 4.25 0 0 1 21.25 7V17A4.25 4.25 0 0 1 17 21.25H12" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 2.75V21.25" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M7.45 10a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.75 10L7.76 10" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M15.25 10H18" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M7.4 14.6A5.4 5.4 0 0 0 12 16.75H17" })
        ] })
      }
    )
  ] });
});
export {
  IconTuringTest
};
