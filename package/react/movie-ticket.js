/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-movie-ticket{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-movie-ticket *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-movie-ticket .b{animation:pxi-movie-ticket-b .95s}@keyframes pxi-movie-ticket-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(1.2px,-.6px) rotate(14deg)}36%{transform:translate(1.2px,-.6px) rotate(14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(-1px) rotate(-2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-movie-ticket .a{animation:pxi-movie-ticket-a .95s}@keyframes pxi-movie-ticket-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-1.6px) rotate(-7deg)}36%{transform:translateX(-1.6px) rotate(-7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(.9px) rotate(1deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-movie-ticket .t{animation:pxi-movie-ticket-t .95s}@keyframes pxi-movie-ticket-t{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.5)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-movie-ticket .d{animation:pxi-movie-ticket-d .95s}@keyframes pxi-movie-ticket-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1,.1)}46%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:none}}}.pxi-movie-ticket .b{transform-box:view-box;transform-origin:14.5px 19px}.pxi-movie-ticket .a{transform-box:view-box;transform-origin:14.5px 19px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMovieTicket = forwardRef(function IconMovieTicket2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-movie-ticket", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-movie-ticket ${className}` : "pxi pxi-movie-ticket",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M14.5 5H6A3.5 3.5 0 0 0 2.5 8.5V9.25A2.75 2.75 0 0 1 2.5 14.75V15.5A3.5 3.5 0 0 0 6 19H14.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.5 5H18A3.5 3.5 0 0 1 21.5 8.5V9.25A2.75 2.75 0 0 0 21.5 14.75V15.5A3.5 3.5 0 0 1 18 19H14.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M14.5 9V10M14.5 14V15" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M7.68 11.33A0.72 0.72 0 0 1 8.75 10.7L9.96 11.37A0.72 0.72 0 0 1 9.96 12.63L8.75 13.3A0.72 0.72 0 0 1 7.68 12.67Z" })
        ]
      }
    )
  ] });
});
export {
  IconMovieTicket
};
