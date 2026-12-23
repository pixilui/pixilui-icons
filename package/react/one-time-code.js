/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-one-time-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-one-time-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-one-time-code .a{animation:pxi-one-time-code-a 1.1s}@keyframes pxi-one-time-code-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1.6px) scale(1.04,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-1.6px)}52%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-one-time-code .b{animation:pxi-one-time-code-b 1.1s}@keyframes pxi-one-time-code-b{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(1.6px) scale(1.04,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-1.6px)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-one-time-code .c{animation:pxi-one-time-code-c 1.1s}@keyframes pxi-one-time-code-c{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(1.6px) scale(1.04,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-1.6px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-one-time-code .d{animation:pxi-one-time-code-d 1.1s}@keyframes pxi-one-time-code-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(2px) scale(1,0)}20%{transform:translateY(-2px) scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1,1.35)}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconOneTimeCode = forwardRef(function IconOneTimeCode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-one-time-code", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-one-time-code ${className}` : "pxi pxi-one-time-code",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M2 9.5A2 2 0 0 1 4 7.5L5.5 7.5A2 2 0 0 1 7.5 9.5L7.5 14.5A2 2 0 0 1 5.5 16.5L4 16.5A2 2 0 0 1 2 14.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", d: "M4.75 10.75L4.75 13.25" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.25 9.5A2 2 0 0 1 11.25 7.5L12.75 7.5A2 2 0 0 1 14.75 9.5L14.75 14.5A2 2 0 0 1 12.75 16.5L11.25 16.5A2 2 0 0 1 9.25 14.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", d: "M12 10.75L12 13.25" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M16.5 9.5A2 2 0 0 1 18.5 7.5L20 7.5A2 2 0 0 1 22 9.5L22 14.5A2 2 0 0 1 20 16.5L18.5 16.5A2 2 0 0 1 16.5 14.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", d: "M19.25 10.75L19.25 13.25" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconOneTimeCode
};
