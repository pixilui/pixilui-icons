/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-stack-trace{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stack-trace *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stack-trace .a{animation:pxi-stack-trace-a 1.1s}@keyframes pxi-stack-trace-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.05,1);opacity:0}18%{transform:scale(.05,1);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}36%{transform:none}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stack-trace .b{animation:pxi-stack-trace-b 1.1s}@keyframes pxi-stack-trace-b{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,32%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}33%{opacity:1}50%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stack-trace .c{animation:pxi-stack-trace-c 1.1s}@keyframes pxi-stack-trace-c{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,48%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}49%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stack-trace .x{animation:pxi-stack-trace-x 1.1s}@keyframes pxi-stack-trace-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.4);opacity:0}60%{transform:rotate(-60deg) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}65%{opacity:1}82%{transform:rotate(8deg) scale(1.12)}97%{transform:none}}}.pxi-stack-trace [pathLength]{stroke-dasharray:1}.pxi-stack-trace .a{transform-box:view-box;transform-origin:3px 4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStackTrace = forwardRef(function IconStackTrace2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-stack-trace", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-stack-trace ${className}` : "pxi pxi-stack-trace",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 4H13.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M4.5 7V7.75A2 2 0 0 0 6.5 9.75H16.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M8 12.75V13.5A2 2 0 0 0 10 15.5H11.5" }),
          /* @__PURE__ */ jsxs("g", { className: "x", children: [
            /* @__PURE__ */ jsx("path", { d: "M13.5 17.5a4.25 4.25 0 1 1 8.5 0a4.25 4.25 0 1 1 -8.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M16.45 16.2L19.05 18.8M19.05 16.2L16.45 18.8" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconStackTrace
};
