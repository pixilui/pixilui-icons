/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-card{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-card *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-card .c{animation:pxi-agent-card-c 1.2s}@keyframes pxi-agent-card-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-card .l{animation:pxi-agent-card-l 1.2s}@keyframes pxi-agent-card-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.2,1)}34%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-card .b{animation:pxi-agent-card-b 1.2s}@keyframes pxi-agent-card-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-agent-card .c{transform-box:view-box;transform-origin:12px 2.5px}.pxi-agent-card .l{transform-box:view-box;transform-origin:9.5px 18.5px}.pxi-agent-card .b{transform-box:view-box;transform-origin:12px 12.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentCard = forwardRef(function IconAgentCard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-card", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-card ${className}` : "pxi pxi-agent-card",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M4.25 8.75A3.5 3.5 0 0 1 7.75 5.25L16.25 5.25A3.5 3.5 0 0 1 19.75 8.75L19.75 18.25A3.5 3.5 0 0 1 16.25 21.75L7.75 21.75A3.5 3.5 0 0 1 4.25 18.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M10 5.25V3.75A1.5 1.5 0 0 1 11.5 2.25H12.5A1.5 1.5 0 0 1 14 3.75V5.25" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.25 12.15A1.9 1.9 0 0 1 10.15 10.25L13.85 10.25A1.9 1.9 0 0 1 15.75 12.15L15.75 13.35A1.9 1.9 0 0 1 13.85 15.25L10.15 15.25A1.9 1.9 0 0 1 8.25 13.35Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 10.25V8.75" }),
            /* @__PURE__ */ jsx("path", { d: "M10.6 12.5V13M13.4 12.5V13" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M9.5 18.5H14.5" })
        ] })
      }
    )
  ] });
});
export {
  IconAgentCard
};
