<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-fog{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fog *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fog .c{animation:pxi-fog-c 1.15s}@keyframes pxi-fog-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(-.4px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fog .a{animation:pxi-fog-a 1.15s}@keyframes pxi-fog-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(-2px) scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fog .b{animation:pxi-fog-b 1.15s}@keyframes pxi-fog-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-3px) scale(1.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fog .d{animation:pxi-fog-d 1.15s}@keyframes pxi-fog-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(1.6px) scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}";
  const shapes = "<path class=\"c\" d=\"M7 13.25A4.4 4.4 0 0 1 6.6 4.5A5.6 5.6 0 0 1 17.4 5.6A3.9 3.9 0 0 1 17 13.25Z\"/><path class=\"a\" d=\"M3.5 17H15\"/><path class=\"b\" d=\"M18.5 17H20.5\"/><path class=\"b\" d=\"M6 20.75H8\"/><path class=\"d\" d=\"M11.5 20.75H20.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="fog" {css} {shapes} {...props} />
