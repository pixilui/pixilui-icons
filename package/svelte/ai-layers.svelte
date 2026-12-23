<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-layers{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-layers *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-layers .s{animation:pxi-ai-layers-s .85s}@keyframes pxi-ai-layers-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(6px) rotate(-20deg) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-1.6px) rotate(90deg) scale(1.12)}76%{transform:translateY(.3px) rotate(90deg) scale(.98)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-layers .b{animation:pxi-ai-layers-b .85s}@keyframes pxi-ai-layers-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(2px) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-1.4px)}72%{transform:translateY(.2px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-layers .c{animation:pxi-ai-layers-c .85s}@keyframes pxi-ai-layers-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(-1.6px) scale(1.05,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(1px)}76%{transform:translateY(-.2px)}90%{transform:none}}}";
  const shapes = "<path class=\"b\" d=\"M4 12.5L11.1 16.1A2 2 0 0 0 12.9 16.1L20 12.5\"/><path class=\"c\" d=\"M4 16.75L11.1 20.35A2 2 0 0 0 12.9 20.35L20 16.75\"/><path class=\"s\" d=\"M12 2Q13.2 5.8 17 7Q13.2 8.2 12 12Q10.8 8.2 7 7Q10.8 5.8 12 2Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-layers" {css} {shapes} {...props} />
