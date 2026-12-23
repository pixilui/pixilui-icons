/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-chat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=new],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-chat .d{animation:pxi-chat-d .5s calc(var(--i)*90ms)}@keyframes pxi-chat-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-3.4px) scale(1.5)}65%{transform:translateY(.8px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chat .b{animation:pxi-chat-b .6s}@keyframes pxi-chat-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scale(.9)}65%{transform:scale(1.04)}}[data-state=new] .pxi-chat .b{animation:pxi-pop .5s cubic-bezier(.34,1.56,.64,1)}@keyframes pxi-pop{from{transform:scale(.6)}}}.pxi-chat .b{transform-origin:15% 90%}[data-state=waiting]{--pxi-re:0;--pxi-wa:1;--pxi-wo:0;--pxi-do:0;--pxi-fa:0}[data-state=working]{--pxi-re:0;--pxi-wa:0;--pxi-wo:1;--pxi-do:0;--pxi-fa:0}[data-state=done]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:1;--pxi-fa:0}[data-state=failed]{--pxi-re:0;--pxi-wa:0;--pxi-wo:0;--pxi-do:0;--pxi-fa:1}.pxi-chat .do,.pxi-chat .dofa,.pxi-chat .fa,.pxi-chat .wa,.pxi-chat .wo{opacity:0}svg.pxi-chat .do{opacity:var(--pxi-do,0)}svg.pxi-chat .dofa{opacity:calc(var(--pxi-do,0) + var(--pxi-fa,0))}svg.pxi-chat .fa{opacity:var(--pxi-fa,0)}svg.pxi-chat .wa{opacity:var(--pxi-wa,0)}svg.pxi-chat .wo{opacity:var(--pxi-wo,0)}.pxi-chat .q0{opacity:var(--pxi-re,1)}.pxi-chat .qd{stroke-dasharray:var(--d) var(--g)}.pxi-chat .qr{stroke-dasharray:0.78 0.22;stroke-dashoffset:.99}.pxi-chat :is(.qo,.qy,.qn){stroke-dasharray:1}.pxi-chat .z{transform-box:view-box;transform-origin:4px 20px}@media (prefers-reduced-motion:no-preference){.pxi-chat :is(.q0,.do,.dofa,.fa,.wa,.wo){transition:opacity .18s}[data-state=working] .pxi-chat .qr{animation:pxi-chat-qr 1.9s linear infinite}@keyframes pxi-chat-qr{from{stroke-dashoffset:1.99}}:is([data-state=done],[data-state=failed]) .pxi-chat .qo{animation:pxi-chat-qo .42s cubic-bezier(.23,1,.32,1)}@keyframes pxi-chat-qo{from{stroke-dashoffset:0.22}}[data-state=done] .pxi-chat .qy{animation:pxi-chat-qy .34s cubic-bezier(.23,1,.32,1) .16s both}[data-state=failed] .pxi-chat .qn{animation:pxi-chat-qy .22s cubic-bezier(.23,1,.32,1) calc(.14s + var(--i)*110ms) both}@keyframes pxi-chat-qy{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}[data-state=working] .pxi-chat .d{animation:pxi-chat-wo-d 1.1s calc(var(--i)*130ms) infinite}@keyframes pxi-chat-wo-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(-2.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(0)}100%{transform:translateY(0)}}[data-state=done] .pxi-chat .z{animation:pxi-chat-do-z .65s}@keyframes pxi-chat-do-z{0%{transform:rotate(-5deg) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{transform:rotate(1deg) scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:rotate(0deg) scale(1)}}[data-state=failed] .pxi-chat .z{animation:pxi-chat-fa-z .56s}@keyframes pxi-chat-fa-z{0%{animation-timing-function:ease-in-out}25%{transform:rotate(-5deg);animation-timing-function:ease-in-out}50%{transform:rotate(4deg);animation-timing-function:ease-in-out}75%{transform:rotate(-2deg);animation-timing-function:ease-in-out}100%{transform:rotate(0deg)}}}[data-pxi-paused] .pxi-chat *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChat = forwardRef(function IconChat2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-chat", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-chat ${className}` : "pxi pxi-chat",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "q0", children: [
            /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M7.6 10.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.9 10.75L7.91 10.75" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M11.7 10.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 10.75L12.01 10.75" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M15.8 10.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.1 10.75L16.11 10.75" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "z", children: [
            /* @__PURE__ */ jsx("path", { className: "wa qd", pathLength: "10", style: { "--d": "0.45", "--g": "0.55" }, d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }),
            /* @__PURE__ */ jsx("path", { className: "wo qr", pathLength: "1", d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }),
            /* @__PURE__ */ jsx("path", { className: "dofa qo", pathLength: "1", d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "wo", children: [
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M7.6 10.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.9 10.75L7.91 10.75" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M11.7 10.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 10.75L12.01 10.75" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M15.8 10.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.1 10.75L16.11 10.75" })
          ] }),
          /* @__PURE__ */ jsx("g", { className: "do", children: /* @__PURE__ */ jsx("path", { className: "qy", pathLength: "1", d: "M8.04 11.12L10.59 13.57A0.4 0.4 0 0 0 11.17 13.54L15.96 7.71" }) }),
          /* @__PURE__ */ jsxs("g", { className: "fa", children: [
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "0" }, d: "M9.5 8.15L14.5 13.15" }),
            /* @__PURE__ */ jsx("path", { className: "qn", pathLength: "1", style: { "--i": "1" }, d: "M14.5 8.15L9.5 13.15" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconChat
};
