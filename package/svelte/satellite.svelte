<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-satellite{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-satellite *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-satellite .d{animation:pxi-satellite-d .95s}@keyframes pxi-satellite-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(0deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-satellite .a{animation:pxi-satellite-a .95s}@keyframes pxi-satellite-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translate(1px,-1px);opacity:0}13%,52%{transform:translate(-2px,2px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{opacity:1}76%{transform:translate(.5px,-.5px) scale(1.08)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-satellite .b{animation:pxi-satellite-b .95s}@keyframes pxi-satellite-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translate(1px,-1px);opacity:0}13%,62%{transform:translate(-2px,2px) scale(.65);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{opacity:1}86%{transform:translate(.5px,-.5px) scale(1.05)}}}.pxi-satellite .d{transform-box:view-box;transform-origin:8px 16.5px}";
  const shapes = "<g class=\"d\"><path d=\"M4.25 9.75A10.4 10.4 0 0 0 14.25 19.75A1 1 0 0 0 14.9 18.1L5.9 9.1A1 1 0 0 0 4.25 9.75ZM10.5 13.5L13.25 10.75\"/></g><path d=\"M6.75 17.5L5 21.25H11.25\"/><path class=\"a\" d=\"M14.25 6.5A3.25 3.25 0 0 1 17.5 9.75\"/><path class=\"b\" d=\"M14.25 2.75A7 7 0 0 1 21.25 9.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="satellite" {css} {shapes} {...props} />
