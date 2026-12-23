/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-book{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-book *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-book .l{animation:pxi-ai-book-l .9s}@keyframes pxi-ai-book-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:skewY(9deg) scale(.72,1)}34%{transform:skewY(9deg) scale(.72,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:skewY(-4deg) scale(1.04,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-book .r{animation:pxi-ai-book-r .9s}@keyframes pxi-ai-book-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:skewY(-9deg) scale(.72,1)}34%{transform:skewY(-9deg) scale(.72,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:skewY(4deg) scale(1.04,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-book .s{animation:pxi-ai-book-s .9s}@keyframes pxi-ai-book-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateY(6px) rotate(-90deg) scale(.1)}34%{transform:translateY(6px) rotate(-90deg) scale(.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.9px) rotate(12deg) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateY(.3px) rotate(-3deg) scale(.98)}}}.pxi-ai-book .l{transform-box:view-box;transform-origin:12px 16px}.pxi-ai-book .r{transform-box:view-box;transform-origin:12px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiBook = forwardRef(function IconAiBook2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-book", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-book ${className}` : "pxi pxi-ai-book",
        children: [
          /* @__PURE__ */ jsx("g", { className: "l", children: /* @__PURE__ */ jsx("path", { d: "M12 10.75C10.4 9.3 8.2 8.6 4.6 8.5A2 2 0 0 0 2.5 10.5V17.4A2 2 0 0 0 4.4 19.4C8 19.6 10.4 20.2 12 21.6" }) }),
          /* @__PURE__ */ jsx("g", { className: "r", children: /* @__PURE__ */ jsx("path", { d: "M12 10.75C13.6 9.3 15.8 8.6 19.4 8.5A2 2 0 0 1 21.5 10.5V17.4A2 2 0 0 1 19.6 19.4C16 19.6 13.6 20.2 12 21.6" }) }),
          /* @__PURE__ */ jsx("path", { d: "M12 10.75V21.6" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 1.5Q12.77 3.93 15.2 4.7Q12.77 5.47 12 7.9Q11.23 5.47 8.8 4.7Q11.23 3.93 12 1.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiBook
};
