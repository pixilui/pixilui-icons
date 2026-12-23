/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-password{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-password *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-password .a{animation:pxi-password-a .64s calc(var(--i)*120ms)}@keyframes pxi-password-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0);opacity:0}17%,36%{transform:rotate(-60deg) scale(0);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}66%{transform:rotate(6deg) scale(1.12)}86%{transform:scale(.97)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-password .f{animation:pxi-password-f .88s}@keyframes pxi-password-f{0%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(.5px)}38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(.5px)}54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.5px)}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPassword = forwardRef(function IconPassword2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-password", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-password ${className}` : "pxi pxi-password",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M1.75 10A4 4 0 0 1 5.75 6L18.25 6A4 4 0 0 1 22.25 10L22.25 14A4 4 0 0 1 18.25 18L5.75 18A4 4 0 0 1 1.75 14Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "0" }, d: "M6.75 10L6.75 14M8.48 11L5.02 13M8.48 13L5.02 11" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "1" }, d: "M12 10L12 14M13.73 11L10.27 13M13.73 13L10.27 11" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "2" }, d: "M17.25 10L17.25 14M18.98 11L15.52 13M18.98 13L15.52 11" })
        ]
      }
    )
  ] });
});
export {
  IconPassword
};
