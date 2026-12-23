/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-watch-agent{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-watch-agent *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-watch-agent .i{animation:pxi-watch-agent-i 1.15s}@keyframes pxi-watch-agent-i{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-2.8px)}32%{transform:translateX(-2.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(2.8px)}66%{transform:translateX(2.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-watch-agent .o{animation:pxi-watch-agent-o 1.15s}@keyframes pxi-watch-agent-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1,.85)}78%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-watch-agent .m{animation:pxi-watch-agent-m 1.15s}@keyframes pxi-watch-agent-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-1.6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(1.6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-watch-agent .f{animation:pxi-watch-agent-f 1.15s}@keyframes pxi-watch-agent-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-watch-agent .m{transform-box:view-box;transform-origin:12px 17px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWatchAgent = forwardRef(function IconWatchAgent2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-watch-agent", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-watch-agent ${className}` : "pxi pxi-watch-agent",
        children: [
          /* @__PURE__ */ jsx("path", { className: "m", d: "M2.25 7A4.25 4.25 0 0 1 6.5 2.75L17.5 2.75A4.25 4.25 0 0 1 21.75 7L21.75 12.75A4.25 4.25 0 0 1 17.5 17L6.5 17A4.25 4.25 0 0 1 2.25 12.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M8.25 21H15.75" }),
          /* @__PURE__ */ jsxs("g", { className: "e", children: [
            /* @__PURE__ */ jsx("path", { className: "o", d: "M6 9.9C7.5 7.6 9.6 6.4 12 6.4C14.4 6.4 16.5 7.6 18 9.9C16.5 12.2 14.4 13.4 12 13.4C9.6 13.4 7.5 12.2 6 9.9Z" }),
            /* @__PURE__ */ jsx("path", { className: "i", d: "M11.1 9.9a0.9 0.9 0 1 1 1.8 0a0.9 0.9 0 1 1 -1.8 0Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconWatchAgent
};
