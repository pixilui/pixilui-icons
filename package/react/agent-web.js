/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-web{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-web *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-web .m{animation:pxi-agent-web-m 1.1s}@keyframes pxi-agent-web-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(1.12,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1.08,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-web .g{animation:pxi-agent-web-g 1.1s}@keyframes pxi-agent-web-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-12deg) scale(1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(10deg) scale(1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-web .e{animation:pxi-agent-web-e 1.1s}@keyframes pxi-agent-web-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(1.6px)}40%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-web .h{animation:pxi-agent-web-h 1.1s}@keyframes pxi-agent-web-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-agent-web .g{transform-box:view-box;transform-origin:17.75px 17.9px}.pxi-agent-web .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentWeb = forwardRef(function IconAgentWeb2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-web", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-web ${className}` : "pxi pxi-agent-web",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "g", children: [
            /* @__PURE__ */ jsx("path", { d: "M13.75 17.9a4 4 0 1 1 8 0a4 4 0 1 1 -8 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M13.75 17.9H21.75" }),
            /* @__PURE__ */ jsx("path", { className: "m", d: "M16.15 17.9A1.6 4 0 1 1 19.35 17.9A1.6 4 0 1 1 16.15 17.9Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconAgentWeb
};
