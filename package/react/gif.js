/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-gif{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gif *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gif .a{animation:pxi-gif-a .54s calc(var(--i)*110ms)}@keyframes pxi-gif-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1px) scale(1.12,.65);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-3px) scale(.95,1.1);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.8px) scale(1.08,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gif .r{animation:pxi-gif-r .95s}@keyframes pxi-gif-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-1deg)}86%{transform:none}}}.pxi-gif .a{transform-box:view-box;transform-origin:12px 14.7px}.pxi-gif .r{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGif = forwardRef(function IconGif2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-gif", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-gif ${className}` : "pxi pxi-gif",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2 9A4.5 4.5 0 0 1 6.5 4.5L17.5 4.5A4.5 4.5 0 0 1 22 9L22 15A4.5 4.5 0 0 1 17.5 19.5L6.5 19.5A4.5 4.5 0 0 1 2 15Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "0" }, d: "M9.6 10.4A1.95 1.95 0 0 0 6 11.25V12.75A1.95 1.95 0 0 0 9.75 13.1V12.4H8.4" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "1" }, d: "M12.75 9.3V14.7" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "2" }, d: "M18 9.3H15.6V14.7M17.5 12.1H15.6" })
        ]
      }
    )
  ] });
});
export {
  IconGif
};
