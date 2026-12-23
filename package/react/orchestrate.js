/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-orchestrate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-orchestrate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-orchestrate .b{animation:pxi-orchestrate-b 1.1s}@keyframes pxi-orchestrate-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-34deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-orchestrate .n{animation:pxi-orchestrate-n .76s calc(var(--i)*130ms)}@keyframes pxi-orchestrate-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.7);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:scale(1.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(.92)}100%{transform:scale(1)}}}.pxi-orchestrate .b{transform-box:view-box;transform-origin:5.2px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconOrchestrate = forwardRef(function IconOrchestrate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-orchestrate", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-orchestrate ${className}` : "pxi pxi-orchestrate",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M6.4 18.9L14 9.25" }),
            /* @__PURE__ */ jsx("path", { d: "M3 20.4a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "0" }, d: "M9.15 3.75a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "1" }, d: "M15.8 5.2a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "2" }, d: "M18.65 11.5a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconOrchestrate
};
