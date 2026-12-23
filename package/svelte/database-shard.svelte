<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-database-shard{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-database-shard *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-shard .l{animation:pxi-database-shard-l 1s}@keyframes pxi-database-shard-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(1.6px)}24%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translate(-2px,.8px) rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(-1.6px,.8px) rotate(-6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateX(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-database-shard .r{animation:pxi-database-shard-r 1s}@keyframes pxi-database-shard-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1.6px)}24%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translate(2px,-.8px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(1.6px,-.8px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}}.pxi-database-shard .l{transform-box:view-box;transform-origin:6.75px 21px}.pxi-database-shard .r{transform-box:view-box;transform-origin:17.25px 21px}";
  const shapes = "<g class=\"l\"><path d=\"M10.25 2.6C6.4 2.8 3.25 4 3.25 5.75V18.25C3.25 20 6.4 21.2 10.25 21.4Z\"/><path d=\"M3.25 12C3.25 13.7 6.4 14.9 10.25 15.1\"/></g><g class=\"r\"><path d=\"M13.75 2.6C17.6 2.8 20.75 4 20.75 5.75V18.25C20.75 20 17.6 21.2 13.75 21.4Z\"/><path d=\"M20.75 12C20.75 13.7 17.6 14.9 13.75 15.1\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="database-shard" {css} {shapes} {...props} />
