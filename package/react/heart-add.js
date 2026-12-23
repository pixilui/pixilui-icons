/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-heart-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-heart-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heart-add .h{animation:pxi-heart-add-h .95s}@keyframes pxi-heart-add-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.74);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:rotate(-5deg) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(3deg) scale(.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.05)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heart-add .k{animation:pxi-heart-add-k .95s}@keyframes pxi-heart-add-k{0%,10%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(200deg) scale(1.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(174deg)}100%{transform:rotate(180deg)}}}.pxi-heart-add .h{transform-box:view-box;transform-origin:12px 12px}.pxi-heart-add .k{transform-box:view-box;transform-origin:12px 11.9px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHeartAdd = forwardRef(function IconHeartAdd2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-heart-add", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-heart-add ${className}` : "pxi pxi-heart-add",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M12 6C11 4.5 9.4 3.6 7.6 3.6C4.7 3.6 2.4 6 2.4 9.1C2.4 13.3 5.7 16.4 10.7 20.1C11.1 20.4 11.5 20.6 12 20.6C12.5 20.6 12.9 20.4 13.3 20.1C18.3 16.4 21.6 13.3 21.6 9.1C21.6 6 19.3 3.6 16.4 3.6C14.6 3.6 13 4.5 12 6Z" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M12 9L12 14.8M9.1 11.9L14.9 11.9" })
        ] })
      }
    )
  ] });
});
export {
  IconHeartAdd
};
