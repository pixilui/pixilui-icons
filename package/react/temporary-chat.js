/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-temporary-chat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-temporary-chat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-temporary-chat .s{animation:pxi-temporary-chat-s .62s calc(var(--i)*60ms)}@keyframes pxi-temporary-chat-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:scale(.2);opacity:0}44%{transform:scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}78%{transform:scale(1.15)}100%{transform:scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTemporaryChat = forwardRef(function IconTemporaryChat2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-temporary-chat", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-temporary-chat ${className}` : "pxi pxi-temporary-chat",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "0" }, d: "M2.75 12.5V9.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "1" }, d: "M3.4 5.6A5 5 0 0 1 7 3.05" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "2" }, d: "M10.75 3H13.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "3" }, d: "M17.2 3.1A5 5 0 0 1 20.7 5.8" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "4" }, d: "M21.25 9.4V12.25" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "5" }, d: "M20.5 15.5A5 5 0 0 1 17 18.15" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "6" }, d: "M13.6 18.25H10.6" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "7" }, d: "M7.4 18.75L4.1 21.35A.8 .8 0 0 1 2.75 20.7V16.4" })
        ]
      }
    )
  ] });
});
export {
  IconTemporaryChat
};
