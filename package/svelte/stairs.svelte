<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-stairs{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stairs *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stairs .b{animation:pxi-stairs-b 1.3s}@keyframes pxi-stairs-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}8%{transform:translateY(-2.4px) rotate(-20deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translate(-6.6px,5.5px) scale(1.18,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translate(-9.6px,1.6px) rotate(-90deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translate(-13px,11px) scale(1.2,.76);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translate(-10px,0) rotate(-40deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translate(-6.6px,5.5px) scale(1.18,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translate(-2.6px,-3.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}88%{transform:translateY(.3px) scale(1.15,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stairs .s{animation:pxi-stairs-s 1.3s}@keyframes pxi-stairs-s{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}25%{transform:translateY(.6px)}34%{transform:none}41%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(.6px)}56%{transform:none}100%{transform:none}}}";
  const shapes = "<path class=\"s\" d=\"M2.25 21.25L7.95 21.25A0.8 0.8 0 0 0 8.75 20.45L8.75 16.55A0.8 0.8 0 0 1 9.55 15.75L14.45 15.75A0.8 0.8 0 0 0 15.25 14.95L15.25 11.05A0.8 0.8 0 0 1 16.05 10.25L21.75 10.25\"/><path class=\"b\" d=\"M16.3 6.4a2.3 2.3 0 1 1 4.6 0a2.3 2.3 0 1 1 -4.6 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="stairs" {css} {shapes} {...props} />
