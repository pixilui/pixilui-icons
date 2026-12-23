/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tripod{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tripod *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tripod .a{animation:pxi-tripod-a 1s}@keyframes pxi-tripod-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:rotate(-34deg)}28%{transform:rotate(-34deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:rotate(5deg)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tripod .b{animation:pxi-tripod-b 1s}@keyframes pxi-tripod-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:rotate(34deg)}28%{transform:rotate(34deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:rotate(-5deg)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tripod .c{animation:pxi-tripod-c 1s}@keyframes pxi-tripod-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(2.4px)}30%{transform:translateY(2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(.2px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tripod .e{animation:pxi-tripod-e 1s}@keyframes pxi-tripod-e{0%,52%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.15)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tripod .n{animation:pxi-tripod-n 1s}@keyframes pxi-tripod-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(.6px)}30%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-.3px)}76%{transform:none}}}.pxi-tripod .a{transform-box:view-box;transform-origin:12px 14.75px}.pxi-tripod .b{transform-box:view-box;transform-origin:12px 14.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTripod = forwardRef(function IconTripod2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tripod", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tripod ${className}` : "pxi pxi-tripod",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M5 5.75A2.75 2.75 0 0 1 7.75 3L16.25 3A2.75 2.75 0 0 1 19 5.75L19 9A2.75 2.75 0 0 1 16.25 11.75L7.75 11.75A2.75 2.75 0 0 1 5 9Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M9.9 7.4a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M12 11.75V14.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 14.75L6.25 21.75" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M12 14.75V20.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 14.75L17.75 21.75" })
        ]
      }
    )
  ] });
});
export {
  IconTripod
};
