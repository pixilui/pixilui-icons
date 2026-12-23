/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-hook{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-hook *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-hook .h{animation:pxi-agent-hook-h 1.1s}@keyframes pxi-agent-hook-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(2.2px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(2.2px) rotate(-3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1.8px) rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(.4px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(-2deg)}100%{transform:translateY(0)}}}.pxi-agent-hook .h{transform-box:view-box;transform-origin:15px 2.2px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentHook = forwardRef(function IconAgentHook2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-hook", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-hook ${className}` : "pxi pxi-agent-hook",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M13.25 3.9a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M15 5.65V15.25A5.5 5.5 0 0 1 4 15.25V11.75" }),
          /* @__PURE__ */ jsx("path", { d: "M4 11.25L7.6 14.4" })
        ] })
      }
    )
  ] });
});
export {
  IconAgentHook
};
