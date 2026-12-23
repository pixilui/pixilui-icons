<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cost{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cost *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cost .t{animation:pxi-cost-drop .6s}@keyframes pxi-cost-drop{0%{transform:translateY(-8px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{transform:translateY(.9px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cost .s{animation:pxi-cost-dip .6s}@keyframes pxi-cost-dip{40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{transform:translateY(.9px)}}}";
  const shapes = "<path class=\"t\" d=\"M9.25 11.25A6 2.25 0 1 1 21.25 11.25A6 2.25 0 1 1 9.25 11.25Z\"/><g class=\"s\"><path d=\"M9.25 15.5A6 2.25 0 0 0 21.25 15.5\"/><path d=\"M9.25 11.25V19.5A6 2.25 0 0 0 21.25 19.5V11.25\"/></g><path d=\"M2.75 4.75A6 2.25 0 1 1 14.75 4.75A6 2.25 0 1 1 2.75 4.75Z\"/><path d=\"M2.75 4.75V17A6 2.25 0 0 0 6 18.9M14.75 4.75V6.5M2.75 8.9A6 2.25 0 0 0 6 10.8M2.75 13A6 2.25 0 0 0 6 14.9\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cost" {css} {shapes} {...props} />
