/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pdf{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pdf *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pdf .l{animation:pxi-pdf-l .52s calc(var(--i)*130ms)}@keyframes pxi-pdf-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-2.6px) scale(.95,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(.6px) scale(1.08,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pdf .t{animation:pxi-pdf-t .85s}@keyframes pxi-pdf-t{0%,26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(.5px)}44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(.5px)}58%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(.5px)}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPdf = forwardRef(function IconPdf2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pdf", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pdf ${className}` : "pxi pxi-pdf",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", d: "M4.25 10.5L4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 10.5M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M4 21V14.25H6A2.1 2.1 0 0 1 6 18.5H4" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M10.25 14.25V21H11.4A2.6 2.6 0 0 0 14 18.4V16.85A2.6 2.6 0 0 0 11.4 14.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "2" }, d: "M17.5 21V14.25H21M17.5 17.75H20.25" })
        ]
      }
    )
  ] });
});
export {
  IconPdf
};
