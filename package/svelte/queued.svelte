<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-queued{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-queued *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-queued .r{animation:pxi-queued-flip .55s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-queued-flip{to{transform:rotate(.5turn)}}:is([data-working],[aria-busy=true]) .pxi-queued .r{animation:pxi-queued-work 1.3s infinite}@keyframes pxi-queued-work{0%{animation-timing-function:cubic-bezier(.3,1.35,.5,1)}42%,to{transform:rotate(.5turn)}}}[data-pxi-paused] .pxi-queued *{animation-play-state:paused!important}";
  const shapes = "<path class=\"r\" d=\"M4.75 3H19.25M4.75 21H19.25M6.5 3V6.5A4 4 0 0 0 8.2 9.75L11.4 12L8.2 14.25A4 4 0 0 0 6.5 17.5V21M17.5 3V6.5A4 4 0 0 1 15.8 9.75L12.6 12L15.8 14.25A4 4 0 0 1 17.5 17.5V21M10.25 18H13.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="queued" {css} {shapes} {...props} />
