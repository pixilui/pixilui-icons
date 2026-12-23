<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-up{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-up *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-up .a{animation:pxi-arrow-up-a .75s}@keyframes pxi-arrow-up-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(0,1.6px) scale(1.06,0.88);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translate(0,-10.4px) scale(0.9,1.12);opacity:0}43%{transform:translate(0,10.4px) scale(0.9,1.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translate(0,-1.1px) scale(1,1.03)}88%{transform:translate(0,0.15px)}}}";
  const shapes = "<path class=\"a\" d=\"M12 20.25L12 4M5.5 10.25L11.29 4.46A1 1 0 0 1 12.71 4.46L18.5 10.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-up" {css} {shapes} {...props} />
