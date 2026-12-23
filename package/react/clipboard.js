/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-clipboard{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-clipboard *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clipboard .k{animation:pxi-clipboard-k .85s}@keyframes pxi-clipboard-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1.2px) scale(1.06,1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(.6px) scale(1.08,.78);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-.1px) scale(.98,1.05)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clipboard .c{animation:pxi-clipboard-c .85s}@keyframes pxi-clipboard-c{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(.8px)}64%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clipboard .l{animation:pxi-clipboard-l .76s calc(var(--i)*90ms)}@keyframes pxi-clipboard-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}41%{opacity:1}82%{stroke-dashoffset:0;opacity:1}}}.pxi-clipboard [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconClipboard = forwardRef(function IconClipboard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-clipboard", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-clipboard ${className}` : "pxi pxi-clipboard",
        children: [
          /* @__PURE__ */ jsx("g", { className: "c", children: /* @__PURE__ */ jsx("path", { d: "M8 4H7.25A4 4 0 0 0 3.25 8V17.5A4 4 0 0 0 7.25 21.5H16.75A4 4 0 0 0 20.75 17.5V8A4 4 0 0 0 16.75 4H16" }) }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M8 3.95A1.7 1.7 0 0 1 9.7 2.25L14.3 2.25A1.7 1.7 0 0 1 16 3.95L16 4.3A1.7 1.7 0 0 1 14.3 6L9.7 6A1.7 1.7 0 0 1 8 4.3Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M8 11.5H16" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M8 15.75H12.75" })
        ]
      }
    )
  ] });
});
export {
  IconClipboard
};
