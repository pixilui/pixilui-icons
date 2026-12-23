/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-clipboard-list{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-clipboard-list *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clipboard-list .r{animation:pxi-clipboard-list-r .56s calc(var(--i)*100ms)}@keyframes pxi-clipboard-list-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(4px);opacity:0}23%,30%{transform:translateY(-5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}72%{transform:translateY(.8px)}100%{transform:translateY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clipboard-list .k{animation:pxi-clipboard-list-k .95s}@keyframes pxi-clipboard-list-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-1.6px)}26%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(.6px) scale(1.05,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clipboard-list .c{animation:pxi-clipboard-list-c .95s}@keyframes pxi-clipboard-list-c{0%,36%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(.9px)}66%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconClipboardList = forwardRef(function IconClipboardList2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-clipboard-list", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-clipboard-list ${className}` : "pxi pxi-clipboard-list",
        children: [
          /* @__PURE__ */ jsx("g", { className: "c", children: /* @__PURE__ */ jsx("path", { d: "M8 4H7.25A4 4 0 0 0 3.25 8V17.5A4 4 0 0 0 7.25 21.5H16.75A4 4 0 0 0 20.75 17.5V8A4 4 0 0 0 16.75 4H16" }) }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M8 3.95A1.7 1.7 0 0 1 9.7 2.25L14.3 2.25A1.7 1.7 0 0 1 16 3.95L16 4.3A1.7 1.7 0 0 1 14.3 6L9.7 6A1.7 1.7 0 0 1 8 4.3Z" }),
          /* @__PURE__ */ jsxs("g", { style: { "--i": "0" }, className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.7 17.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8 17.25L8.01 17.25" }),
            /* @__PURE__ */ jsx("path", { d: "M11.25 17.25H16" })
          ] }),
          /* @__PURE__ */ jsxs("g", { style: { "--i": "1" }, className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.7 13.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8 13.75L8.01 13.75" }),
            /* @__PURE__ */ jsx("path", { d: "M11.25 13.75H16" })
          ] }),
          /* @__PURE__ */ jsxs("g", { style: { "--i": "2" }, className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.7 10.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8 10.25L8.01 10.25" }),
            /* @__PURE__ */ jsx("path", { d: "M11.25 10.25H16" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconClipboardList
};
