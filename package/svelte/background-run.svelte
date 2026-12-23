<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-background-run{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-background-run *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-background-run .f{animation:pxi-background-run-f 1.15s}@keyframes pxi-background-run-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translate(-.8px,.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translate(1.5px,-1.5px) scale(.9)}56%{transform:translate(1.5px,-1.5px) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translate(-.3px,.3px) scale(1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-background-run .b{animation:pxi-background-run-b 1.15s}@keyframes pxi-background-run-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translate(.6px,-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translate(-.9px,.9px)}56%{transform:translate(-.9px,.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-background-run .s{animation:pxi-background-run-s 1.15s}@keyframes pxi-background-run-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(720deg)}100%{transform:rotate(720deg)}}}.pxi-background-run .s{transform-box:view-box;transform-origin:9.4px 14.75px}";
  const shapes = "<path class=\"b\" d=\"M7 5.6A3.6 3.6 0 0 1 10.5 2.75H18.1A3.65 3.65 0 0 1 21.75 6.4V13A3.6 3.6 0 0 1 19.4 16.4\"/><g class=\"f\"><path d=\"M2.25 12A3.75 3.75 0 0 1 6 8.25L12.75 8.25A3.75 3.75 0 0 1 16.5 12L16.5 17.5A3.75 3.75 0 0 1 12.75 21.25L6 21.25A3.75 3.75 0 0 1 2.25 17.5Z\"/><path class=\"s\" d=\"M10.85 12.24A2.9 2.9 0 1 1 7.02 13.09\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="background-run" {css} {shapes} {...props} />
