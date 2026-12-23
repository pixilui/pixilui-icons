<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-elevenlabs{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-elevenlabs *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-elevenlabs .a{animation:pxi-brand-elevenlabs-a 1.05s}@keyframes pxi-brand-elevenlabs-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(1,.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(1,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(1,.55);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:scale(1,1.03)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-elevenlabs .b{animation:pxi-brand-elevenlabs-b 1.05s}@keyframes pxi-brand-elevenlabs-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:scale(1,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1,.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:scale(1,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1,.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-brand-elevenlabs path{fill:currentColor;stroke:none}";
  const shapes = "<path class=\"a\" d=\"M5.84 2V22H9.95V2Z\"/><path class=\"b\" d=\"M14.05 2V22H18.16V2Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-elevenlabs" {css} {shapes} {...props} />
