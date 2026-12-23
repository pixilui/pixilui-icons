/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pull-request-draft{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pull-request-draft *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-draft .q{animation:pxi-pull-request-draft-q .6s calc(var(--i)*90ms)}@keyframes pxi-pull-request-draft-q{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateY(-3px);opacity:0}25%,34%{transform:translateY(3.5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}70%{transform:translateY(-.5px);opacity:1}86%{transform:translateY(.1px);opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pull-request-draft .a{animation:pxi-pull-request-draft-a .85s}@keyframes pxi-pull-request-draft-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.06,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(.96,1.1)}68%{transform:none}}}.pxi-pull-request-draft .a{transform-box:view-box;transform-origin:18.25px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPullRequestDraft = forwardRef(function IconPullRequestDraft2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pull-request-draft", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pull-request-draft ${className}` : "pxi pxi-pull-request-draft",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M5.75 8L5.75 16" }),
          /* @__PURE__ */ jsx("path", { d: "M3 5.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M3 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M15.5 18.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "0" }, d: "M18.25 13.5V12" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "1" }, d: "M18.25 8.75V7.25" }),
          /* @__PURE__ */ jsx("path", { className: "q", style: { "--i": "2" }, d: "M17.95 3.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.25 3.5L18.26 3.5" })
        ]
      }
    )
  ] });
});
export {
  IconPullRequestDraft
};
