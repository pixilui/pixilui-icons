<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-not-equal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-not-equal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-not-equal .s{animation:pxi-not-equal-s .9s}@keyframes pxi-not-equal-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}25%{opacity:1}42%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-not-equal .a{animation:pxi-not-equal-a .9s}@keyframes pxi-not-equal-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateY(3px)}34%{transform:translateY(3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-1.8px) rotate(-6deg)}72%{transform:translateY(.3px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-not-equal .b{animation:pxi-not-equal-b .9s}@keyframes pxi-not-equal-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateY(-3px)}34%{transform:translateY(-3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(1.8px) rotate(-6deg)}72%{transform:translateY(-.3px)}88%{transform:none}}}.pxi-not-equal [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"a\" d=\"M4.5 9H19.5\"/><path class=\"b\" d=\"M4.5 15H19.5\"/><path class=\"s\" pathLength=\"1\" d=\"M16.5 4L7.5 20\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="not-equal" {css} {shapes} {...props} />
