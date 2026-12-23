/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-memory-leak{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-memory-leak *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-memory-leak .d{animation:pxi-memory-leak-d 1.15s}@keyframes pxi-memory-leak-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateY(7px) scale(.8,1.1);opacity:0}27%{transform:translateY(-2.5px) scale(.2);opacity:0}32%{opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1px) scale(1.08,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(-1px) scale(.94,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-memory-leak .m{animation:pxi-memory-leak-m 1.15s}@keyframes pxi-memory-leak-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-.8px)}40%{transform:translateY(.6px) scale(1.03,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(-.4px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-memory-leak .b{animation:pxi-memory-leak-b 1.15s}@keyframes pxi-memory-leak-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(1,.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-memory-leak .l{animation:pxi-memory-leak-l 1.15s}@keyframes pxi-memory-leak-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-memory-leak .d{transform-box:view-box;transform-origin:12px 14.75px}.pxi-memory-leak .b{transform-box:view-box;transform-origin:12px 8.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMemoryLeak = forwardRef(function IconMemoryLeak2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-memory-leak", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-memory-leak ${className}` : "pxi pxi-memory-leak",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 5.5A2.75 2.75 0 0 1 5.75 2.75L18.25 2.75A2.75 2.75 0 0 1 21 5.5L21 9A2.75 2.75 0 0 1 18.25 11.75L5.75 11.75A2.75 2.75 0 0 1 3 9Z" }),
            /* @__PURE__ */ jsx("path", { className: "b", d: "M7.5 6.25V8.25M12 6.25V8.25M16.5 6.25V8.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M5.75 14.25V14.75M18.25 14.25V14.75" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M12 14.75C13.6 16.9 14.6 18.1 14.6 19.4A2.6 2.6 0 0 1 9.4 19.4C9.4 18.1 10.4 16.9 12 14.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconMemoryLeak
};
