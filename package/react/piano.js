/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-piano{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-piano *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-piano .k{animation:pxi-piano-k .56s calc(var(--i)*170ms)}@keyframes pxi-piano-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(2.6px) scale(1,.9)}48%{transform:translateY(2.6px) scale(1,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.5px)}100%{transform:translateY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-piano .b{animation:pxi-piano-b .9s}@keyframes pxi-piano-b{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.8px) rotate(-1.5deg)}34%{transform:none}38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(.8px) rotate(1.5deg)}70%{transform:none}}}.pxi-piano .b{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPiano = forwardRef(function IconPiano2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-piano", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-piano ${className}` : "pxi pxi-piano",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.75 8A4 4 0 0 1 6.75 4L17.25 4A4 4 0 0 1 21.25 8L21.25 16A4 4 0 0 1 17.25 20L6.75 20A4 4 0 0 1 2.75 16Z" }),
            /* @__PURE__ */ jsx("path", { d: "M8.9 14.5V20M15.1 14.5V20" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "0" }, d: "M7.2 4.8A0.8 0.8 0 0 1 8 4L9.8 4A0.8 0.8 0 0 1 10.6 4.8L10.6 12.2A0.8 0.8 0 0 1 9.8 13L8 13A0.8 0.8 0 0 1 7.2 12.2Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "1" }, d: "M13.4 4.8A0.8 0.8 0 0 1 14.2 4L16 4A0.8 0.8 0 0 1 16.8 4.8L16.8 12.2A0.8 0.8 0 0 1 16 13L14.2 13A0.8 0.8 0 0 1 13.4 12.2Z" })
        ]
      }
    )
  ] });
});
export {
  IconPiano
};
