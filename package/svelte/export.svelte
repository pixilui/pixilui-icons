<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-export{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-export *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-export .a{animation:pxi-export-fly .55s}@keyframes pxi-export-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(6px,0px);opacity:0}31%{transform:translate(-5.1px,0px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-export .p{animation:pxi-export-p .55s}@keyframes pxi-export-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateX(-1px) rotate(-4deg)}65%{transform:translateX(.3px)}}}";
  const shapes = "<path class=\"p\" d=\"M11 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25L4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 12.75M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9\"/><g class=\"a\"><path d=\"M12.5 18.25L20.75 18.25M18 15.25L20.36 17.61A0.9 0.9 0 0 1 20.36 18.89L18 21.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="export" {css} {shapes} {...props} />
