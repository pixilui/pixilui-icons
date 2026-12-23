<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-chevron-double-down{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chevron-double-down *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chevron-double-down .a{animation:pxi-chevron-double-down-a .85s}@keyframes pxi-chevron-double-down-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-2.4px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(7px);opacity:0}37%{transform:translateY(-8px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}64%{transform:translateY(1.4px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chevron-double-down .b{animation:pxi-chevron-double-down-b .85s}@keyframes pxi-chevron-double-down-b{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(8px);opacity:0}45%{transform:translateY(-6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}74%{transform:translateY(1.2px)}92%{transform:none}}}";
  const shapes = "<path class=\"a\" d=\"M18 12.5L12.92 17.58A1.3 1.3 0 0 1 11.08 17.58L6 12.5\"/><path class=\"b\" d=\"M18 5.5L12.92 10.58A1.3 1.3 0 0 1 11.08 10.58L6 5.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="chevron-double-down" {css} {shapes} {...props} />
