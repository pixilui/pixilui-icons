/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-server-rack{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-server-rack *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-rack .u{animation:pxi-server-rack-u .56s calc(var(--i)*170ms)}@keyframes pxi-server-rack-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateX(4px) scale(1.04)}46%{transform:translateX(4px) scale(1.04);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:translateX(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-server-rack .f{animation:pxi-server-rack-f .95s}@keyframes pxi-server-rack-f{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(.4px)}76%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconServerRack = forwardRef(function IconServerRack2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-server-rack", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-server-rack ${className}` : "pxi pxi-server-rack",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M4.5 2V22M19.5 2V22" }),
          /* @__PURE__ */ jsxs("g", { className: "u", style: { "--i": "0" }, children: [
            /* @__PURE__ */ jsx("path", { d: "M4.5 4.55A0.8 0.8 0 0 1 5.3 3.75L18.7 3.75A0.8 0.8 0 0 1 19.5 4.55L19.5 7.7A0.8 0.8 0 0 1 18.7 8.5L5.3 8.5A0.8 0.8 0 0 1 4.5 7.7Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7.7 6.15a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8 6.15L8.01 6.15M13 6.15L16 6.15" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "u", style: { "--i": "1" }, children: [
            /* @__PURE__ */ jsx("path", { d: "M4.5 10.8A0.8 0.8 0 0 1 5.3 10L18.7 10A0.8 0.8 0 0 1 19.5 10.8L19.5 13.95A0.8 0.8 0 0 1 18.7 14.75L5.3 14.75A0.8 0.8 0 0 1 4.5 13.95Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7.7 12.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8 12.4L8.01 12.4M13 12.4L16 12.4" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "u", style: { "--i": "2" }, children: [
            /* @__PURE__ */ jsx("path", { d: "M4.5 17.05A0.8 0.8 0 0 1 5.3 16.25L18.7 16.25A0.8 0.8 0 0 1 19.5 17.05L19.5 20.2A0.8 0.8 0 0 1 18.7 21L5.3 21A0.8 0.8 0 0 1 4.5 20.2Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7.7 18.65a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8 18.65L8.01 18.65M13 18.65L16 18.65" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconServerRack
};
