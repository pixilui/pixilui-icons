<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-down{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-down *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-down .a{animation:pxi-arrow-down-a .75s}@keyframes pxi-arrow-down-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(0,-1.6px) scale(1.06,0.88);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translate(0,10.4px) scale(0.9,1.12);opacity:0}43%{transform:translate(0,-10.4px) scale(0.9,1.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translate(0,1.1px) scale(1,1.03)}88%{transform:translate(0,-0.15px)}}}";
  const shapes = "<path class=\"a\" d=\"M12 3.75L12 20M18.5 13.75L12.71 19.54A1 1 0 0 1 11.29 19.54L5.5 13.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-down" {css} {shapes} {...props} />
