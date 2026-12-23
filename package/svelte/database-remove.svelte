<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-database-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-database-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-remove .m{animation:pxi-database-remove-m .95s}@keyframes pxi-database-remove-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1.4px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(10px);opacity:0}37%,58%{transform:translateY(-5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{opacity:1}82%{transform:translateY(.5px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-remove .t{animation:pxi-database-remove-t .95s}@keyframes pxi-database-remove-t{0%,30%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(-.4px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-remove .s{animation:pxi-database-remove-s .95s}@keyframes pxi-database-remove-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(4px) scale(1.3,1);opacity:0}35%,44%{transform:translateX(-5px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}74%{transform:translateX(.8px)}90%{transform:none}}}";
  const shapes = "<path d=\"M4 5.5V18.5A8 3 0 0 0 11.25 21.5M20 5.5V11\"/><path class=\"m\" d=\"M4 12A8 3 0 0 0 12 15\"/><path class=\"t\" d=\"M4 5.5A8 3 0 1 1 20 5.5A8 3 0 1 1 4 5.5Z\"/><path class=\"s\" d=\"M14.5 18H21.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="database-remove" {css} {shapes} {...props} />
