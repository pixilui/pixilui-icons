/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-certificate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-certificate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-certificate .a{animation:pxi-certificate-a .9s}@keyframes pxi-certificate-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,16%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}17%{opacity:1}36%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-certificate .b{animation:pxi-certificate-b .9s}@keyframes pxi-certificate-b{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}29%{opacity:1}44%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-certificate .s{animation:pxi-certificate-s .9s}@keyframes pxi-certificate-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.4);opacity:0}15%,40%{transform:translateY(-2px) scale(1.4);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{opacity:1}56%{transform:scale(.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.05)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-certificate .r{animation:pxi-certificate-r .9s}@keyframes pxi-certificate-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(1,0)}58%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1,1.15)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-certificate .f{animation:pxi-certificate-f .9s}@keyframes pxi-certificate-f{0%,54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.7px)}82%{transform:none}}}.pxi-certificate [pathLength]{stroke-dasharray:1}.pxi-certificate .r{transform-box:view-box;transform-origin:17.25px 17.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCertificate = forwardRef(function IconCertificate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-certificate", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-certificate ${className}` : "pxi pxi-certificate",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M9.75 17.5L6.25 17.5A4 4 0 0 1 2.25 13.5L2.25 7.5A4 4 0 0 1 6.25 3.5L17.75 3.5A4 4 0 0 1 21.75 7.5L21.75 9" }),
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M6.5 8H14" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M6.5 12H10" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M14.9 17.6V22L17.25 20.6L19.6 22V17.6" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M13.75 14.75a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconCertificate
};
