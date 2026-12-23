/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-contact{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-contact *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-contact .t{animation:pxi-contact-t .56s calc(var(--i)*80ms)}@keyframes pxi-contact-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(-1.8px) scale(1,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1px) scale(1,1.15)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-contact .h{animation:pxi-contact-h .85s}@keyframes pxi-contact-h{0%,20%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(-.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-contact .b{animation:pxi-contact-b .85s}@keyframes pxi-contact-b{0%,24%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(1.04,.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(.98,1.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:none}}}.pxi-contact .b{transform-box:view-box;transform-origin:10.75px 17.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconContact = forwardRef(function IconContact2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-contact", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-contact ${className}` : "pxi pxi-contact",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3 6.75A4.25 4.25 0 0 1 7.25 2.5L14.25 2.5A4.25 4.25 0 0 1 18.5 6.75L18.5 17.25A4.25 4.25 0 0 1 14.25 21.5L7.25 21.5A4.25 4.25 0 0 1 3 17.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M8.25 9.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.5 17.25C6.9 15.2 8.6 14.25 10.75 14.25C12.9 14.25 14.6 15.2 15 17.25" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "0" }, d: "M21.25 5.25L21.25 7.75" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "1" }, d: "M21.25 10.75L21.25 13.25" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "2" }, d: "M21.25 16.25L21.25 18.75" })
        ]
      }
    )
  ] });
});
export {
  IconContact
};
