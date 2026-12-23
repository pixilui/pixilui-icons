<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-film{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-film *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-film .s{animation:pxi-film-s .85s}@keyframes pxi-film-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(3.75px);animation-timing-function:steps(1)}26.1%{transform:translateY(0)}32%{transform:translateY(0);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(3.75px);animation-timing-function:steps(1)}56.1%{transform:translateY(0)}62%{transform:translateY(0);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:translateY(3.75px)}100%{transform:translateY(3.75px)}}}";
  const shapes = "<path d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16ZM7.5 3V21M16.5 3V21\"/><g class=\"s\"><path d=\"M3 8.25H7.5M3 12H7.5M3 15.75H7.5M16.5 15.75H21M16.5 12H21M16.5 8.25H21\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="film" {css} {shapes} {...props} />
