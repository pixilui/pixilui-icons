/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-localhost{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-localhost *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-localhost .h{animation:pxi-localhost-h 1s}@keyframes pxi-localhost-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.8px) scale(1.1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-3.6px) rotate(-5deg) scale(.96,1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(.8px) scale(1.12,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.6px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-localhost .s{animation:pxi-localhost-s 1s}@keyframes pxi-localhost-s{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(.5px) scale(1.02,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-localhost .b{animation:pxi-localhost-b 1s}@keyframes pxi-localhost-b{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(.6px) scale(1.03,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}}.pxi-localhost .h{transform-box:view-box;transform-origin:12px 15.75px}.pxi-localhost .s{transform-box:view-box;transform-origin:12px 16.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLocalhost = forwardRef(function IconLocalhost2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-localhost", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-localhost ${className}` : "pxi pxi-localhost",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M4.25 16.25V7A3.25 3.25 0 0 1 7.5 3.75H16.5A3.25 3.25 0 0 1 19.75 7V16.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M1.75 20.25H22.25" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M8.5 10.77A0.8 0.8 0 0 1 8.78 10.16L11.41 7.9A0.9 0.9 0 0 1 12.59 7.9L15.22 10.16A0.8 0.8 0 0 1 15.5 10.77L15.5 14.55A1.2 1.2 0 0 1 14.3 15.75L9.7 15.75A1.2 1.2 0 0 1 8.5 14.55Z" })
        ]
      }
    )
  ] });
});
export {
  IconLocalhost
};
