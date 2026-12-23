/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-control-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-control-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-control-key .c{animation:pxi-control-key-c .9s}@keyframes pxi-control-key-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(4px) scale(1.15,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-3.4px) scale(.94,1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(3px) scale(1.1,.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(-.8px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-control-key .l{animation:pxi-control-key-l .9s}@keyframes pxi-control-key-l{0%,12%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(1.2px) scale(1.15,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:none}52%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(1px) scale(1.12,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}}.pxi-control-key .c{transform-box:view-box;transform-origin:12px 13.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconControlKey = forwardRef(function IconControlKey2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-control-key", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-control-key ${className}` : "pxi pxi-control-key",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M5.5 13.5L11.15 7.85A1.2 1.2 0 0 1 12.85 7.85L18.5 13.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M8 18.25H16" })
        ]
      }
    )
  ] });
});
export {
  IconControlKey
};
