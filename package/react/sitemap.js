/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sitemap{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sitemap *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sitemap .t{animation:pxi-sitemap-t 1s}@keyframes pxi-sitemap-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-4px);opacity:0}15%,18%{transform:translateY(-6px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{opacity:1}40%{transform:translateY(.8px) scale(1.1)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sitemap .s{animation:pxi-sitemap-s 1s}@keyframes pxi-sitemap-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:linear}35%{opacity:1}40%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sitemap .l{animation:pxi-sitemap-l 1s}@keyframes pxi-sitemap-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}41%{opacity:1}56%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sitemap .r{animation:pxi-sitemap-r 1s}@keyframes pxi-sitemap-r{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}41%{opacity:1}56%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sitemap .m{animation:pxi-sitemap-m 1s}@keyframes pxi-sitemap-m{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}41%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sitemap .b{animation:pxi-sitemap-b .64s calc(var(--i)*70ms)}@keyframes pxi-sitemap-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.2);opacity:0}17%,56%{transform:translateY(-5px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{opacity:1}84%{transform:translateY(.8px) scale(1.12)}100%{transform:translateY(0) scale(1)}}}.pxi-sitemap [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSitemap = forwardRef(function IconSitemap2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sitemap", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sitemap ${className}` : "pxi pxi-sitemap",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M8.5 4.3A1.8 1.8 0 0 1 10.3 2.5L13.7 2.5A1.8 1.8 0 0 1 15.5 4.3L15.5 6.2A1.8 1.8 0 0 1 13.7 8L10.3 8A1.8 1.8 0 0 1 8.5 6.2Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M12 8V11.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M12 11.5H7.5A3 3 0 0 0 4.5 14.5V16" }),
          /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", d: "M12 11.5H16.5A3 3 0 0 1 19.5 14.5V16" }),
          /* @__PURE__ */ jsx("path", { className: "m", pathLength: "1", d: "M12 11.5V16" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M2.25 17.5A1.5 1.5 0 0 1 3.75 16L5.25 16A1.5 1.5 0 0 1 6.75 17.5L6.75 19.5A1.5 1.5 0 0 1 5.25 21L3.75 21A1.5 1.5 0 0 1 2.25 19.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M9.75 17.5A1.5 1.5 0 0 1 11.25 16L12.75 16A1.5 1.5 0 0 1 14.25 17.5L14.25 19.5A1.5 1.5 0 0 1 12.75 21L11.25 21A1.5 1.5 0 0 1 9.75 19.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M17.25 17.5A1.5 1.5 0 0 1 18.75 16L20.25 16A1.5 1.5 0 0 1 21.75 17.5L21.75 19.5A1.5 1.5 0 0 1 20.25 21L18.75 21A1.5 1.5 0 0 1 17.25 19.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconSitemap
};
