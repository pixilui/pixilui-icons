/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-folder-music{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-music *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-music .n{animation:pxi-folder-music-n 1.05s}@keyframes pxi-folder-music-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(-1.4px) rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(.4px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1.4px) rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(.4px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-music .f{animation:pxi-folder-music-f 1.05s}@keyframes pxi-folder-music-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(.4px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-.8px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(.4px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(-.8px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-folder-music .f{transform-box:view-box;transform-origin:12px 20.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFolderMusic = forwardRef(function IconFolderMusic2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-folder-music", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-folder-music ${className}` : "pxi pxi-folder-music",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z" }),
          /* @__PURE__ */ jsxs("g", { className: "n", children: [
            /* @__PURE__ */ jsx("path", { d: "M10.6 16V10.75L15 9.9V15.1" }),
            /* @__PURE__ */ jsx("path", { d: "M7.9 16a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12.3 15.1a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconFolderMusic
};
