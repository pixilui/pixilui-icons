<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-eraser{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-eraser *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eraser .e{animation:pxi-eraser-e 1s}@keyframes pxi-eraser-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateX(5px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(-2px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(4.4px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(-1.6px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateX(.4px) rotate(1deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eraser .l{animation:pxi-eraser-l 1s}@keyframes pxi-eraser-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(.5,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.95,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(1.02,1)}94%{transform:none}}}.pxi-eraser .e{transform-box:view-box;transform-origin:9px 20px}.pxi-eraser .l{transform-box:view-box;transform-origin:20.5px 20px}";
  const shapes = "<g class=\"e\"><path d=\"M12.48 4.27A1.8 1.8 0 0 1 15.02 4.27L19.73 8.98A1.8 1.8 0 0 1 19.73 11.52L11.6 19.65A1.2 1.2 0 0 1 10.75 20L7.9 20A1.2 1.2 0 0 1 7.05 19.65L3.41 16.01A1.4 1.4 0 0 1 3 15.02L3 14.33A1.4 1.4 0 0 1 3.41 13.34Z\"/><path d=\"M8.25 8.5L15.5 15.75\"/></g><path class=\"l\" d=\"M7.4 20H20.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="eraser" {css} {shapes} {...props} />
