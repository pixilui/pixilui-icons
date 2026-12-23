/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-issue{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-issue *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-issue .c{animation:pxi-issue-c 1s}@keyframes pxi-issue-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.97)}26%{transform:scale(.97);animation-timing-function:ease-in-out}36%{transform:translateY(-.6px) rotate(-8deg);animation-timing-function:ease-in-out}46%{transform:rotate(7deg);animation-timing-function:ease-in-out}56%{transform:rotate(-5deg);animation-timing-function:ease-in-out}66%{transform:rotate(3deg);animation-timing-function:ease-in-out}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-issue .o{animation:pxi-issue-o 1s}@keyframes pxi-issue-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.4);animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-issue .d{animation:pxi-issue-d 1s}@keyframes pxi-issue-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.7)}30%{transform:scale(1.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-issue .t{animation:pxi-issue-t 1s}@keyframes pxi-issue-t{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.08,1)}86%{transform:none}}}.pxi-issue .t{transform-box:view-box;transform-origin:14.25px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconIssue = forwardRef(function IconIssue2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-issue", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-issue ${className}` : "pxi pxi-issue",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 9.25A4.5 4.5 0 0 1 6.75 4.75L17.25 4.75A4.5 4.5 0 0 1 21.75 9.25L21.75 14.75A4.5 4.5 0 0 1 17.25 19.25L6.75 19.25A4.5 4.5 0 0 1 2.25 14.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M5.35 12a2.9 2.9 0 1 1 5.8 0a2.9 2.9 0 1 1 -5.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M7.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM8.25 12L8.26 12" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M14.25 10H18M14.25 14H16.25" })
        ] })
      }
    )
  ] });
});
export {
  IconIssue
};
