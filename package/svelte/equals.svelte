<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-equals{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-equals *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equals .a{animation:pxi-equals-a .9s}@keyframes pxi-equals-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(6px) rotate(180deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(-.8px) rotate(180deg) scale(1.08,1)}88%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-equals .b{animation:pxi-equals-b .9s}@keyframes pxi-equals-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(-6px) rotate(180deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(.8px) rotate(180deg) scale(1.08,1)}88%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}}";
  const shapes = "<path class=\"a\" d=\"M4.5 9H19.5\"/><path class=\"b\" d=\"M4.5 15H19.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="equals" {css} {shapes} {...props} />
