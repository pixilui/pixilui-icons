/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-book-open{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-book-open *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-book-open .a{animation:pxi-book-open-a .95s}@keyframes pxi-book-open-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:skewY(-14deg) scale(.06,1)}32%{transform:skewY(-14deg) scale(.06,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:skewY(3deg) scale(1.08,1)}76%{transform:scale(.99,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-book-open .b{animation:pxi-book-open-b .95s}@keyframes pxi-book-open-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:skewY(14deg) scale(.06,1)}32%{transform:skewY(14deg) scale(.06,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:skewY(-3deg) scale(1.08,1)}76%{transform:scale(.99,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-book-open .s{animation:pxi-book-open-s .95s}@keyframes pxi-book-open-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-1px)}32%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(.6px)}74%{transform:none}}}.pxi-book-open .a{transform-box:view-box;transform-origin:12px 13px}.pxi-book-open .b{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBookOpen = forwardRef(function IconBookOpen2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-book-open", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-book-open ${className}` : "pxi pxi-book-open",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 6.5V20.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 6.5C10.25 4.6 7.6 3.75 4.25 3.75A1.75 1.75 0 0 0 2.5 5.5V16.5A1.75 1.75 0 0 0 4.25 18.25C7.6 18.25 10.25 18.9 12 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 6.5C13.75 4.6 16.4 3.75 19.75 3.75A1.75 1.75 0 0 1 21.5 5.5V16.5A1.75 1.75 0 0 1 19.75 18.25C16.4 18.25 13.75 18.9 12 20.75" })
        ]
      }
    )
  ] });
});
export {
  IconBookOpen
};
