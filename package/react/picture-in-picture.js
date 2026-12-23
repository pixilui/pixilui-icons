/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-picture-in-picture{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-picture-in-picture *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-picture-in-picture .w{animation:pxi-picture-in-picture-w .85s}@keyframes pxi-picture-in-picture-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translate(-1.6px,-1.6px) scale(1.4)}42%{transform:translate(-1.6px,-1.6px) scale(1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translate(.4px,.4px) scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:scale(1.03)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-picture-in-picture .f{animation:pxi-picture-in-picture-f .85s}@keyframes pxi-picture-in-picture-f{0%,58%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(.5px,.5px)}90%{transform:none}}}.pxi-picture-in-picture .w{transform-box:view-box;transform-origin:21.75px 19.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPictureInPicture = forwardRef(function IconPictureInPicture2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-picture-in-picture", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-picture-in-picture ${className}` : "pxi pxi-picture-in-picture",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M9.5 19.5L6.75 19.5A4.5 4.5 0 0 1 2.25 15L2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 9.5" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M12.75 14.95A2.2 2.2 0 0 1 14.95 12.75L19.55 12.75A2.2 2.2 0 0 1 21.75 14.95L21.75 17.3A2.2 2.2 0 0 1 19.55 19.5L14.95 19.5A2.2 2.2 0 0 1 12.75 17.3Z" })
        ]
      }
    )
  ] });
});
export {
  IconPictureInPicture
};
