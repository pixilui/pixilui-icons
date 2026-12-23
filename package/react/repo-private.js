/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-repo-private{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-repo-private *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repo-private .k{animation:pxi-repo-private-k 1.05s}@keyframes pxi-repo-private-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:skewY(-5deg) scale(.72,1.02)}32%{transform:skewY(-5deg) scale(.72,1.02);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:scale(1.03,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repo-private .h{animation:pxi-repo-private-h 1.05s}@keyframes pxi-repo-private-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-2.2px) rotate(-26deg)}46%{transform:translateY(-2.2px) rotate(-26deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repo-private .b{animation:pxi-repo-private-b 1.05s}@keyframes pxi-repo-private-b{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(.8px) scale(1.06,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-repo-private .t{animation:pxi-repo-private-t 1.05s}@keyframes pxi-repo-private-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(1.08,1)}72%{transform:none}}}.pxi-repo-private .k{transform-box:view-box;transform-origin:3.5px 12px}.pxi-repo-private .t{transform-box:view-box;transform-origin:8px 6.75px}.pxi-repo-private .h{transform-box:view-box;transform-origin:19.7px 16.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRepoPrivate = forwardRef(function IconRepoPrivate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-repo-private", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-repo-private ${className}` : "pxi pxi-repo-private",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M11.25 21.25H6.5A3 3 0 0 1 3.5 18.25V5.5A3 3 0 0 1 6.5 2.5H17A2.5 2.5 0 0 1 19.5 5V8.75" }),
            /* @__PURE__ */ jsx("path", { d: "M3.5 18.25A2.75 2.75 0 0 1 6.25 15.5H11.25" }),
            /* @__PURE__ */ jsx("path", { className: "t", d: "M8 6.75H14.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13.5 18.4A1.9 1.9 0 0 1 15.4 16.5L19.6 16.5A1.9 1.9 0 0 1 21.5 18.4L21.5 20.1A1.9 1.9 0 0 1 19.6 22L15.4 22A1.9 1.9 0 0 1 13.5 20.1Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M15.3 16.5V15.25A2.2 2.2 0 0 1 19.7 15.25V16.5" })
        ]
      }
    )
  ] });
});
export {
  IconRepoPrivate
};
