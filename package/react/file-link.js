/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-link{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-link *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-link .a{animation:pxi-file-link-a .95s}@keyframes pxi-file-link-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-3.4px) rotate(-20deg)}30%{transform:translateX(-3.4px) rotate(-20deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateX(1px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-.6px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-link .b{animation:pxi-file-link-b .95s}@keyframes pxi-file-link-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(3.4px) rotate(20deg)}30%{transform:translateX(3.4px) rotate(20deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateX(-1px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(.6px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-link .m{animation:pxi-file-link-m .95s}@keyframes pxi-file-link-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0,1)}44%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.4,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-link .p{animation:pxi-file-link-p .95s}@keyframes pxi-file-link-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.05,.98)}32%{transform:scale(1.05,.98);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:scale(.92,1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.02)}82%{transform:none}}}.pxi-file-link .p{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileLink = forwardRef(function IconFileLink2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-link", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-link ${className}` : "pxi pxi-file-link",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "p", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "f", d: "M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M10.75 13H9.75A2.25 2.25 0 0 0 9.75 17.5H10.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13.25 13H14.25A2.25 2.25 0 0 1 14.25 17.5H13.25" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M10.5 15.25H13.5" })
        ]
      }
    )
  ] });
});
export {
  IconFileLink
};
