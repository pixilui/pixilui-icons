/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-fetch-page{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fetch-page *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fetch-page .a{animation:pxi-fetch-page-a 1s}@keyframes pxi-fetch-page-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1.8px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(5px);opacity:0}39%{transform:translateY(-7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}70%{transform:translateY(1px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fetch-page .w{animation:pxi-fetch-page-w 1s}@keyframes pxi-fetch-page-w{0%,16%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-.5px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fetch-page .t{animation:pxi-fetch-page-t 1s}@keyframes pxi-fetch-page-t{0%,16%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-.5px)}78%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFetchPage = forwardRef(function IconFetchPage2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-fetch-page", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-fetch-page ${className}` : "pxi pxi-fetch-page",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M7.25 16.5H6.75A4.5 4.5 0 0 1 2.25 12V6.75A4.5 4.5 0 0 1 6.75 2.25H17.25A4.5 4.5 0 0 1 21.75 6.75V12A4.5 4.5 0 0 1 17.25 16.5H16.75" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M2.25 7.25H21.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 11L12 20.75M9 18.9L11.36 21.26A0.9 0.9 0 0 0 12.64 21.26L15 18.9" })
        ]
      }
    )
  ] });
});
export {
  IconFetchPage
};
