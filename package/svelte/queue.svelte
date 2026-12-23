<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-queue{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-queue *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-queue .q{animation:pxi-queue-q .55s calc((2 - var(--i))*80ms) both}@keyframes pxi-queue-q{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateX(-8px);opacity:0}31%{transform:translateX(7px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}}";
  const shapes = "<path class=\"q\" style=\"--i:0\" d=\"M3.75 4.5L20.25 4.5\"/><path class=\"q\" style=\"--i:1\" d=\"M3.75 9L20.25 9\"/><path class=\"q\" style=\"--i:2\" d=\"M3 16A2.75 2.75 0 0 1 5.75 13.25L18.25 13.25A2.75 2.75 0 0 1 21 16L21 17.5A2.75 2.75 0 0 1 18.25 20.25L5.75 20.25A2.75 2.75 0 0 1 3 17.5Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="queue" {css} {shapes} {...props} />
