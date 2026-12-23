/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-domain{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-domain *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-domain .w{animation:pxi-domain-w .62s calc(var(--i)*110ms)}@keyframes pxi-domain-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-3px);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(-.3px)}100%{transform:translateY(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-domain .m{animation:pxi-domain-m .95s}@keyframes pxi-domain-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1.3,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-domain .m{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDomain = forwardRef(function IconDomain2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-domain", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-domain ${className}` : "pxi pxi-domain",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M3.6 8.25A9.25 9.25 0 0 1 20.4 8.25M3.6 15.75A9.25 9.25 0 0 0 20.4 15.75" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M8.6 8.25C9.3 5.8 10.6 3.9 12 2.75C13.4 3.9 14.7 5.8 15.4 8.25M8.6 15.75C9.3 18.2 10.6 20.1 12 21.25C13.4 20.1 14.7 18.2 15.4 15.75" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "0" }, d: "M2.6 10.75L3.54 12.91A0.3 0.3 0 0 0 4.09 12.93L4.73 11.64A0.3 0.3 0 0 1 5.27 11.64L5.91 12.93A0.3 0.3 0 0 0 6.46 12.91L7.4 10.75" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "1" }, d: "M9.6 10.75L10.54 12.91A0.3 0.3 0 0 0 11.09 12.93L11.73 11.64A0.3 0.3 0 0 1 12.27 11.64L12.91 12.93A0.3 0.3 0 0 0 13.46 12.91L14.4 10.75" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "2" }, d: "M16.6 10.75L17.54 12.91A0.3 0.3 0 0 0 18.09 12.93L18.73 11.64A0.3 0.3 0 0 1 19.27 11.64L19.91 12.93A0.3 0.3 0 0 0 20.46 12.91L21.4 10.75" })
        ]
      }
    )
  ] });
});
export {
  IconDomain
};
