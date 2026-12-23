/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-passkey{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-passkey *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-passkey .r{animation:pxi-draw .32s cubic-bezier(.23,1,.32,1) calc(var(--i)*110ms) both}:is([data-working],[aria-busy=true]) .pxi-passkey .r{animation:pxi-passkey-scan 1.8s calc(var(--i)*150ms) infinite backwards}@keyframes pxi-passkey-scan{0%{stroke-dashoffset:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}25%,75%{stroke-dashoffset:0;opacity:1}95%,to{stroke-dashoffset:0;opacity:.2}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-passkey .r{stroke-dasharray:1}[data-pxi-paused] .pxi-passkey *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPasskey = forwardRef(function IconPasskey2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-passkey", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-passkey ${className}` : "pxi pxi-passkey",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", style: { "--i": "0" }, d: "M12 11L12 14.5" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", style: { "--i": "1" }, d: "M8.25 15.5V11.25A3.75 3.75 0 0 1 15.75 11.25V13.75" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", style: { "--i": "1" }, d: "M15.5 17.25C15.2 18.7 14.6 20 13.6 21.1" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", style: { "--i": "2" }, d: "M8.3 4.65A7.5 7.5 0 0 1 19.5 11.2V14.25C19.5 15.8 19.2 17.2 18.7 18.6" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", style: { "--i": "2" }, d: "M4.5 15.25V11.2C4.5 9.7 4.95 8.3 5.7 7.1" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", style: { "--i": "2" }, d: "M8.6 18.9C9 20 9.6 20.8 10.4 21.4" })
        ]
      }
    )
  ] });
});
export {
  IconPasskey
};
