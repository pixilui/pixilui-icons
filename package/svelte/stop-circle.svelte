<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-stop-circle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stop-circle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stop-circle .t{animation:pxi-stop-circle-t .85s}@keyframes pxi-stop-circle-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:rotate(-90deg) scale(.45);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(8deg) scale(1.25);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(-2deg) scale(.95)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stop-circle .r{animation:pxi-stop-circle-r .85s}@keyframes pxi-stop-circle-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.92)}30%{transform:scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.06)}76%{transform:none}}}";
  const shapes = "<path class=\"r\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"t\" d=\"M8.75 10.45A1.7 1.7 0 0 1 10.45 8.75L13.55 8.75A1.7 1.7 0 0 1 15.25 10.45L15.25 13.55A1.7 1.7 0 0 1 13.55 15.25L10.45 15.25A1.7 1.7 0 0 1 8.75 13.55Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="stop-circle" {css} {shapes} {...props} />
