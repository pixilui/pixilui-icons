<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-record{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-record *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-record .r{animation:pxi-record-r .9s}@keyframes pxi-record-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.92)}36%{transform:scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.04)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-record .d{animation:pxi-record-d .9s}@keyframes pxi-record-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:scale(1.16);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.1)}86%{transform:scale(.99)}}}";
  const shapes = "<path class=\"r\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"d\" d=\"M6.75 12a5.25 5.25 0 1 1 10.5 0a5.25 5.25 0 1 1 -10.5 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="record" {css} {shapes} {...props} />
