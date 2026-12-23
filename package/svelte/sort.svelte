<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sort{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sort *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sort .a{animation:pxi-sort-fly .55s}@keyframes pxi-sort-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(0px,7px);opacity:0}31%{transform:translate(0px,-5.95px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sort .l{animation:pxi-sort-l .5s calc(var(--i)*70ms)}@keyframes pxi-sort-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scaleX(.35)}65%{transform:scaleX(1.08)}}.pxi-sort .a{transition:rotate .45s cubic-bezier(.3,1.35,.5,1)}}.pxi-sort .l{transform-origin:0 50%}[data-state=asc] .pxi-sort .a{rotate:180deg}";
  const shapes = "<path class=\"l\" style=\"--i:0\" d=\"M3 4.5L18 4.5\"/><path class=\"l\" style=\"--i:1\" d=\"M3 10.5L12.5 10.5\"/><path class=\"l\" style=\"--i:2\" d=\"M3 16.5L9 16.5\"/><g class=\"a\"><path d=\"M17.5 9.75L17.5 20.5M14.25 17.5L16.86 20.11A0.9 0.9 0 0 0 18.14 20.11L20.75 17.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sort" {css} {shapes} {...props} />
