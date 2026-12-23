<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-palm-tree{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-palm-tree *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-palm-tree .w{animation:pxi-palm-tree-w 1.2s}@keyframes pxi-palm-tree-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-palm-tree .l{animation:pxi-palm-tree-l 1.2s}@keyframes pxi-palm-tree-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(20deg) skewX(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-14deg) skewX(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(8deg) skewX(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}}.pxi-palm-tree .l{transform-box:view-box;transform-origin:12.75px 9px}.pxi-palm-tree .w{transform-box:view-box;transform-origin:12.25px 21.25px}";
  const shapes = "<g class=\"w\"><path d=\"M12.75 9C13.9 13 13.6 17 12.25 21.25\"/><g class=\"l\"><path d=\"M12.75 9C10.5 6.5 7 6.4 3.75 9.25C7 9.6 10 9.6 12.75 9ZM12.75 9C11.8 5.75 9.6 3.75 6.25 3.5M12.75 9C12.75 5.75 14.5 3.2 17.75 2.75M12.75 9C15.5 6.4 18.5 6.6 21.25 9.75C18.2 9.9 15.4 9.8 12.75 9Z\"/></g></g><path d=\"M7 21.25H18\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="palm-tree" {css} {shapes} {...props} />
