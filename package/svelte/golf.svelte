<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-golf{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-golf *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-golf .b{animation:pxi-golf-b 1.1s}@keyframes pxi-golf-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translate(-9px,-9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1;animation-timing-function:ease-in-out}50%{transform:translate(-10px,4px) scale(.4);opacity:0}51%,58%{transform:translate(1.4px,-3px) scale(1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{opacity:1}76%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-golf .f{animation:pxi-golf-f 1.1s}@keyframes pxi-golf-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:skewY(10deg) scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:skewY(-12deg) scale(1.08,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:skewY(8deg) scale(.85,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-golf .m{animation:pxi-golf-m 1.1s}@keyframes pxi-golf-m{0%,46%{transform:none;animation-timing-function:ease-in-out}54%{transform:rotate(-4deg);animation-timing-function:ease-in-out}62%{transform:rotate(4deg);animation-timing-function:ease-in-out}70%{transform:rotate(-2deg);animation-timing-function:ease-in-out}80%{transform:none}}}.pxi-golf .f{transform-box:view-box;transform-origin:10px 6.5px}.pxi-golf .m{transform-box:view-box;transform-origin:10px 18px}";
  const shapes = "<g class=\"m\"><path d=\"M10 18V2.75\"/><path class=\"f\" d=\"M10 3.25L18.25 6.5L10 9.75\"/></g><path d=\"M7 16.4C4.6 16.8 3 17.7 3 18.75C3 20.25 6.5 21.5 11 21.5C15.5 21.5 19 20.25 19 18.75C19 17.7 17.4 16.9 15 16.4\"/><path class=\"b\" d=\"M19 14a1.25 1.25 0 1 1 2.5 0a1.25 1.25 0 1 1 -2.5 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="golf" {css} {shapes} {...props} />
