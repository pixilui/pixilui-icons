/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-xylophone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-xylophone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-xylophone .m{animation:pxi-xylophone-m 1.05s}@keyframes pxi-xylophone-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{transform:translateY(1.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translate(2.6px,-.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translate(5.1px,2.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translate(7.8px,-.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translate(10.3px,3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translate(11.6px,.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translate(12.2px,3.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(7px,-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-xylophone .b{animation:pxi-xylophone-b .44s calc(var(--i)*170ms)}@keyframes pxi-xylophone-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(3px) scale(1.12,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1.8px) scale(.95,1.1)}80%{transform:translateY(.4px)}100%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconXylophone = forwardRef(function IconXylophone2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-xylophone", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-xylophone ${className}` : "pxi pxi-xylophone",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M2.25 10.65A1.4 1.4 0 0 1 3.65 9.25L4.45 9.25A1.4 1.4 0 0 1 5.85 10.65L5.85 19.85A1.4 1.4 0 0 1 4.45 21.25L3.65 21.25A1.4 1.4 0 0 1 2.25 19.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M7.4 11.4A1.4 1.4 0 0 1 8.8 10L9.6 10A1.4 1.4 0 0 1 11 11.4L11 19.1A1.4 1.4 0 0 1 9.6 20.5L8.8 20.5A1.4 1.4 0 0 1 7.4 19.1Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M12.55 12.15A1.4 1.4 0 0 1 13.95 10.75L14.75 10.75A1.4 1.4 0 0 1 16.15 12.15L16.15 18.35A1.4 1.4 0 0 1 14.75 19.75L13.95 19.75A1.4 1.4 0 0 1 12.55 18.35Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "3" }, d: "M17.7 12.9A1.4 1.4 0 0 1 19.1 11.5L19.9 11.5A1.4 1.4 0 0 1 21.3 12.9L21.3 17.6A1.4 1.4 0 0 1 19.9 19L19.1 19A1.4 1.4 0 0 1 17.7 17.6Z" }),
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.35 4.6a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M5.7 3.9L11.5 1.6" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconXylophone
};
