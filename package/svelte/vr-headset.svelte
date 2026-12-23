<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-vr-headset{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-vr-headset *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vr-headset .v{animation:pxi-vr-headset-v 1.1s}@keyframes pxi-vr-headset-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translate(-2px,-1.4px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translate(2px,-.6px) rotate(13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(1px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-vr-headset .e{animation:pxi-vr-headset-e 1.1s}@keyframes pxi-vr-headset-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(1.8px)}52%{transform:translateX(1.8px) scale(1,.1)}58%{transform:translateX(1.8px) scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}";
  const shapes = "<g class=\"v\"><path d=\"M6.25 6H17.75A4.25 4.25 0 0 1 22 10.25V14A4.25 4.25 0 0 1 17.75 18.25H16.5A3 3 0 0 1 14.2 17.1L13.2 15.8A1.55 1.55 0 0 0 10.8 15.8L9.8 17.1A3 3 0 0 1 7.5 18.25H6.25A4.25 4.25 0 0 1 2 14V10.25A4.25 4.25 0 0 1 6.25 6Z\"/><path class=\"e\" d=\"M6.75 11V12.5M17.25 11V12.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="vr-headset" {css} {shapes} {...props} />
