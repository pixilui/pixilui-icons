<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-database-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-database-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-add .p{animation:pxi-database-add-p .85s}@keyframes pxi-database-add-p{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translate(4px,3px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{opacity:1}48%{transform:translate(-1.6px,-1.2px) scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(.3px,.2px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-add .m{animation:pxi-database-add-m .85s}@keyframes pxi-database-add-m{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.3px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-add .t{animation:pxi-database-add-t .85s}@keyframes pxi-database-add-t{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1.9px);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}}";
  const shapes = "<path d=\"M4 5.5V18.5A8 3 0 0 0 11.25 21.5M20 5.5V11.5\"/><path class=\"m\" d=\"M4 12A8 3 0 0 0 12 15\"/><path class=\"t\" d=\"M4 5.5A8 3 0 1 1 20 5.5A8 3 0 1 1 4 5.5Z\"/><path class=\"p\" d=\"M17.75 14.5V21.5M14.25 18H21.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="database-add" {css} {shapes} {...props} />
