/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-playlist{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-playlist *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-playlist .a{animation:pxi-playlist-a .85s}@keyframes pxi-playlist-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(-3px);opacity:0}21%,48%{transform:translate(-4px,0);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}78%{transform:translateX(.5px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-playlist .b{animation:pxi-playlist-b .85s}@keyframes pxi-playlist-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateY(-5.5px) scale(1.8,1);opacity:1}25%{transform:translateY(3px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{opacity:1}58%{transform:translateY(-.3px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-playlist .c{animation:pxi-playlist-c .85s}@keyframes pxi-playlist-c{0%,6%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateY(-5.5px) scale(1.4,1);opacity:1}29%,34%{transform:translateY(3px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}68%{transform:translateY(-.3px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-playlist .t{animation:pxi-playlist-t .85s}@keyframes pxi-playlist-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-1px) scale(.84)}38%{transform:translateX(-1px) scale(.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1.3px) scale(1.1)}78%{transform:translateX(-.2px)}}}.pxi-playlist .b{transform-box:view-box;transform-origin:3px 10.5px}.pxi-playlist .c{transform-box:view-box;transform-origin:3px 16px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPlaylist = forwardRef(function IconPlaylist2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-playlist", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-playlist ${className}` : "pxi pxi-playlist",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 5H21" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 10.5H13" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3 16H10" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M13.65 14.66A1.71 1.71 0 0 1 16.19 13.16L19.06 14.76A1.71 1.71 0 0 1 19.06 17.74L16.19 19.34A1.71 1.71 0 0 1 13.65 17.84Z" })
        ]
      }
    )
  ] });
});
export {
  IconPlaylist
};
