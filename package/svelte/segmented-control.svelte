<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-segmented-control{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-segmented-control *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-segmented-control .k{animation:pxi-segmented-control-k 1.15s}@keyframes pxi-segmented-control-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(4px) scale(1.2,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateX(8px)}50%{transform:translateX(8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translateX(4px) scale(1.2,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-segmented-control .a{animation:pxi-segmented-control-a 1.15s}@keyframes pxi-segmented-control-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-3px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateX(-8.8px);opacity:1}50%{transform:translateX(-8.8px);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(-4px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(0);opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-segmented-control .f{animation:pxi-segmented-control-f 1.15s}@keyframes pxi-segmented-control-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}98%{transform:none}}}";
  const shapes = "<path class=\"f\" d=\"M1.75 10.75A4.75 4.75 0 0 1 6.5 6L17.5 6A4.75 4.75 0 0 1 22.25 10.75L22.25 13.25A4.75 4.75 0 0 1 17.5 18L6.5 18A4.75 4.75 0 0 1 1.75 13.25Z\"/><path class=\"k\" d=\"M4.5 11.15A2.4 2.4 0 0 1 6.9 8.75L9.1 8.75A2.4 2.4 0 0 1 11.5 11.15L11.5 12.85A2.4 2.4 0 0 1 9.1 15.25L6.9 15.25A2.4 2.4 0 0 1 4.5 12.85Z\"/><path class=\"a\" d=\"M15.25 12H18.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="segmented-control" {css} {shapes} {...props} />
