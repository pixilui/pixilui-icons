/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-location-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-location-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-location-add .p{animation:pxi-location-add-p .95s}@keyframes pxi-location-add-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-4px);opacity:0}15%,18%{transform:translateY(-5px) scale(.94,1.08);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}25%{opacity:1}38%{transform:translateY(.6px) scale(1.12,.74);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.6px) scale(.96,1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translateY(.2px) scale(1.03,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-location-add .k{animation:pxi-location-add-k .95s}@keyframes pxi-location-add-k{0%,30%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(200deg) scale(1.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(176deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-location-add .g{animation:pxi-location-add-g .95s}@keyframes pxi-location-add-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.5)}28%{transform:scale(.5);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:scale(1.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(.94)}76%{transform:none}}}.pxi-location-add .p{transform-box:view-box;transform-origin:12px 19px}.pxi-location-add .k{transform-box:view-box;transform-origin:12px 9px}.pxi-location-add .g{transform-box:view-box;transform-origin:12px 19.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLocationAdd = forwardRef(function IconLocationAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-location-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-location-add ${className}` : "pxi pxi-location-add",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "p", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 19C11.5 19 11.05 18.8 10.7 18.4C7.6 15 5.25 12.3 5.25 8.9A6.75 6.75 0 0 1 18.75 8.9C18.75 12.3 16.4 15 13.3 18.4C12.95 18.8 12.5 19 12 19Z" }),
            /* @__PURE__ */ jsx("path", { className: "k", d: "M12 6.75L12 11.25M9.75 9L14.25 9" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "g", d: "M6.9 17.35C4.7 17.75 3.25 18.45 3.25 19.25C3.25 20.6 7.2 21.75 12 21.75C16.8 21.75 20.75 20.6 20.75 19.25C20.75 18.45 19.3 17.75 17.1 17.35" })
        ]
      }
    )
  ] });
});
export {
  IconLocationAdd
};
