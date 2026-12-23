<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-voice{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-voice *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-voice .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 80ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-voice .c{animation:pxi-ai-voice-lift .55s}@keyframes pxi-ai-voice-lift{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-1.8px)}62%{transform:translateY(.4px)}}:is([data-working],[aria-busy=true]) .pxi-ai-voice .k{animation:pxi-ai-voice-glow 1.2s ease-in-out infinite}@keyframes pxi-ai-voice-glow{50%{transform:scale(.75) rotate(-14deg)}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}[data-pxi-paused] .pxi-ai-voice *{animation-play-state:paused!important}";
  const shapes = "<path class=\"c\" d=\"M15.75 10.5V11.25A3.75 3.75 0 0 1 8.25 11.25V6.25A3.75 3.75 0 0 1 11.5 2.53\"/><path d=\"M4.75 11.5A7.25 7.25 0 0 0 19.25 11.5M12 18.75V21.75\"/><g class=\"k\" style=\"--i:0\"><path d=\"M17.5 1.75Q18.22 4.03 20.5 4.75Q18.22 5.47 17.5 7.75Q16.78 5.47 14.5 4.75Q16.78 4.03 17.5 1.75Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-voice" {css} {shapes} {...props} />
