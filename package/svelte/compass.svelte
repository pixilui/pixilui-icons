<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-compass{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-compass *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compass .n{animation:pxi-compass-n 1s}@keyframes pxi-compass-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-75deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(48deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}91%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compass .r{animation:pxi-compass-r 1s}@keyframes pxi-compass-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}}.pxi-compass .n{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"r\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"n\" d=\"M14.66 8.41A0.7 0.7 0 0 1 15.59 9.34L13.74 13.3A0.9 0.9 0 0 1 13.3 13.74L9.34 15.59A0.7 0.7 0 0 1 8.41 14.66L10.26 10.7A0.9 0.9 0 0 1 10.7 10.26Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="compass" {css} {shapes} {...props} />
