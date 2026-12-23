<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-stack{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stack *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stack .b{animation:pxi-stack-b .85s}@keyframes pxi-stack-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(5px) scale(1.6,1);opacity:0}25%{transform:translateY(5px);opacity:0}44%{transform:translateY(5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}74%{transform:translateY(-.7px) scale(1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stack .a{animation:pxi-stack-a .85s}@keyframes pxi-stack-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(2.6px) scale(1.2,1);opacity:0}32%{transform:translateY(2.6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}62%{transform:translateY(-.7px) scale(1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stack .c{animation:pxi-stack-c .85s}@keyframes pxi-stack-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-1.4px)}32%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(.7px) scale(1.02,.97)}72%{transform:none}}}.pxi-stack .c{transform-box:view-box;transform-origin:12px 21.25px}";
  const shapes = "<path class=\"c\" d=\"M3 13.25A3.75 3.75 0 0 1 6.75 9.5L17.25 9.5A3.75 3.75 0 0 1 21 13.25L21 17.5A3.75 3.75 0 0 1 17.25 21.25L6.75 21.25A3.75 3.75 0 0 1 3 17.5Z\"/><path class=\"a\" d=\"M5.25 6.25H18.75\"/><path class=\"b\" d=\"M7.75 3H16.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="stack" {css} {shapes} {...props} />
