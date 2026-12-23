/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-vpn{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-vpn *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vpn .m{animation:pxi-vpn-m 1.05s}@keyframes pxi-vpn-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}17%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(1.5,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}51%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1.12,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vpn .g{animation:pxi-vpn-g 1.05s}@keyframes pxi-vpn-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vpn .s{animation:pxi-vpn-s 1.05s}@keyframes pxi-vpn-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-3.2px) rotate(-24deg)}52%{transform:translateY(-3.2px) rotate(-24deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}}.pxi-vpn .s{transform-box:view-box;transform-origin:19.6px 16.5px}.pxi-vpn .g{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVpn = forwardRef(function IconVpn2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-vpn", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-vpn ${className}` : "pxi pxi-vpn",
        children: [
          /* @__PURE__ */ jsx("path", { className: "g", d: "M20.9 9.6A9 9 0 1 0 11.4 20.95M3.4 9H20.5M3.4 15H11" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M11.6 3C7.3 7.6 7.3 16.2 11.4 20.95M12.2 3C14 5 15 7.2 15.4 9.6" }),
          /* @__PURE__ */ jsx("path", { d: "M13.85 18.3A1.8 1.8 0 0 1 15.65 16.5L19.55 16.5A1.8 1.8 0 0 1 21.35 18.3L21.35 19.95A1.8 1.8 0 0 1 19.55 21.75L15.65 21.75A1.8 1.8 0 0 1 13.85 19.95Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.6 16.5V15.25A2 2 0 0 1 19.6 15.25V16.5" })
        ]
      }
    )
  ] });
});
export {
  IconVpn
};
