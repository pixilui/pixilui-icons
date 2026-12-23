/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-web-crawler{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-web-crawler *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-web-crawler .b{animation:pxi-web-crawler-b 1.15s}@keyframes pxi-web-crawler-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-4px) scale(.95,1.03)}30%{transform:translateY(-4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(1.6px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-web-crawler .t{animation:pxi-web-crawler-t 1.15s}@keyframes pxi-web-crawler-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1,.25)}30%{transform:scale(1,.25);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:scale(1,1.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-web-crawler .l{animation:pxi-web-crawler-l 1.15s}@keyframes pxi-web-crawler-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(.9,1.05);animation-timing-function:ease-in-out}26%{transform:scale(1.05,.92);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:scale(.88,1.08);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.05,.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-web-crawler .t{transform-box:view-box;transform-origin:12px 2px}.pxi-web-crawler .b{transform-box:view-box;transform-origin:12px 14px}.pxi-web-crawler .l{transform-box:view-box;transform-origin:12px 14px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWebCrawler = forwardRef(function IconWebCrawler2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-web-crawler", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-web-crawler ${className}` : "pxi pxi-web-crawler",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M12 2V7.25" }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.6 14a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10.2 14.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10.5 14.25L10.51 14.25M13.2 14.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM13.5 14.25L13.51 14.25" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M8.6 11.2L5.6 9.5L4.5 6.5M7.6 14H3.25M8.6 16.8L5.9 18.4L5 21.5M15.4 11.2L18.4 9.5L19.5 6.5M16.4 14H20.75M15.4 16.8L18.1 18.4L19 21.5" }),
            /* @__PURE__ */ jsx("path", { d: "M12 9.6V7.25" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconWebCrawler
};
