<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-axe{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-axe *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-axe .a{animation:pxi-axe-a 1s}@keyframes pxi-axe-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:rotate(-52deg)}30%{transform:rotate(-52deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:rotate(20deg);animation-timing-function:ease-in-out}50%{transform:rotate(13deg);animation-timing-function:ease-in-out}56%{transform:rotate(18deg);animation-timing-function:ease-in-out}62%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}}.pxi-axe .a{transform-box:view-box;transform-origin:4px 20.5px}";
  const shapes = "<g class=\"a\"><path d=\"M4 20.5L15 9.5\"/><path d=\"M12.6 6.4L16.9 2.9C19.75 4.5 21 7 21.1 11.1L16.9 10.9Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="axe" {css} {shapes} {...props} />
