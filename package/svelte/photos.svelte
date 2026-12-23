<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-photos{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-photos *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-photos .f{animation:pxi-photos-f .95s}@keyframes pxi-photos-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-4px,4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(1px,-1px) rotate(5deg)}76%{transform:rotate(-1deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-photos .b{animation:pxi-photos-b .95s}@keyframes pxi-photos-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(3.4px,-3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(-1px,1px)}76%{transform:none}}}.pxi-photos .f{transform-box:view-box;transform-origin:14px 9.75px}";
  const shapes = "<path class=\"b\" d=\"M6.75 7A4.25 4.25 0 0 0 2.75 11.2V17A4.25 4.25 0 0 0 7 21.25H13A4.25 4.25 0 0 0 17 18.5\"/><g class=\"f\"><path d=\"M6.75 6.75A4 4 0 0 1 10.75 2.75L17.25 2.75A4 4 0 0 1 21.25 6.75L21.25 12.75A4 4 0 0 1 17.25 16.75L10.75 16.75A4 4 0 0 1 6.75 12.75Z\"/><path d=\"M7 15.1L10.35 11.75A1.2 1.2 0 0 1 12.05 11.75L16.8 16.5\"/><path d=\"M15.3 7.4a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="photos" {css} {shapes} {...props} />
