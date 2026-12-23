/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-meeting-notes{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-meeting-notes *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-meeting-notes .v{animation:pxi-meeting-notes-v .62s calc(var(--i)*65ms)}@keyframes pxi-meeting-notes-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1,.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1,1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-meeting-notes .l{animation:pxi-meeting-notes-l .8s calc(var(--i)*150ms)}@keyframes pxi-meeting-notes-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0,1)}40%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1.1,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-meeting-notes .c{animation:pxi-meeting-notes-c 1.1s}@keyframes pxi-meeting-notes-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-meeting-notes .l{transform-box:view-box;transform-origin:7.5px 15.6px}.pxi-meeting-notes .c{transform-box:view-box;transform-origin:12px 21.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMeetingNotes = forwardRef(function IconMeetingNotes2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-meeting-notes", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-meeting-notes ${className}` : "pxi pxi-meeting-notes",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3.5 6.5A4.25 4.25 0 0 1 7.75 2.25L16.25 2.25A4.25 4.25 0 0 1 20.5 6.5L20.5 17.5A4.25 4.25 0 0 1 16.25 21.75L7.75 21.75A4.25 4.25 0 0 1 3.5 17.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "0" }, d: "M7.75 6.85L7.75 8.65" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "1" }, d: "M10.6 5.55L10.6 9.95" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "2" }, d: "M13.4 6.55L13.4 8.95" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "3" }, d: "M16.25 5.85L16.25 9.65" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M7.5 13.75H16.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M7.5 17.5H13" })
        ]
      }
    )
  ] });
});
export {
  IconMeetingNotes
};
