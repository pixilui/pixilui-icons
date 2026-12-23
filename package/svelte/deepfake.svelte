<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-deepfake{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-deepfake *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-deepfake .b{animation:pxi-deepfake-b 1.1s}@keyframes pxi-deepfake-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(2.6px)}30%{transform:translateX(2.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translate(5px,-2px);opacity:0}45%{transform:translate(5px,2px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}72%{transform:translate(-.6px,0)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-deepfake .a{animation:pxi-deepfake-a 1.1s}@keyframes pxi-deepfake-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(-1.8px)}48%{transform:translateX(-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(.5px)}88%{transform:none}}}.pxi-deepfake .e{stroke-dasharray:2.24 2.24}";
  const shapes = "<g class=\"a\"><path d=\"M12 3A5 5 0 0 0 12 13\"/><path d=\"M12 16.5C7.1 16.5 3.9 18.3 3 21.5\"/></g><g class=\"b\"><path class=\"e\" d=\"M12 3A5 5 0 0 1 12 13\"/><path class=\"e\" d=\"M12 16.5C16.9 16.5 20.1 18.3 21 21.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="deepfake" {css} {shapes} {...props} />
