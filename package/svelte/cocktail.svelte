<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cocktail{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cocktail *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cocktail .g{animation:pxi-cocktail-g 1.05s}@keyframes pxi-cocktail-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cocktail .o{animation:pxi-cocktail-o 1.05s}@keyframes pxi-cocktail-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-46deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(3deg)}94%{transform:none}}}.pxi-cocktail .o{transform-box:view-box;transform-origin:11.6px 8.8px}.pxi-cocktail .g{transform-box:view-box;transform-origin:12px 21.25px}";
  const shapes = "<g class=\"g\"><path d=\"M3.5 5H20.5L12 14.25ZM12 14.25V21.25M8 21.25H16\"/><g class=\"o\"><path d=\"M15.75 2.25L11.3 8.7\"/><path d=\"M9.5 9.6a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0Z\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cocktail" {css} {shapes} {...props} />
