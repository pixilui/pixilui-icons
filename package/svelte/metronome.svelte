<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-metronome{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-metronome *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-metronome .a{animation:pxi-metronome-a 1.1s}@keyframes pxi-metronome-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-66deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-62deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(2deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-metronome .b{animation:pxi-metronome-b 1.1s}@keyframes pxi-metronome-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-metronome .a{transform-box:view-box;transform-origin:12px 16.25px}.pxi-metronome .b{transform-box:view-box;transform-origin:12px 21.25px}";
  const shapes = "<g class=\"b\"><path d=\"M8.63 4.28A2 2 0 0 1 10.57 2.75L13.43 2.75A2 2 0 0 1 15.37 4.28L18.6 17.54A3 3 0 0 1 15.68 21.25L8.32 21.25A3 3 0 0 1 5.4 17.54ZM5.75 16.25H18.25\"/></g><g class=\"a\"><path d=\"M12 16.25L18.5 5\"/><path d=\"M15.7 9.3a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16 9.3L16.01 9.3\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="metronome" {css} {shapes} {...props} />
