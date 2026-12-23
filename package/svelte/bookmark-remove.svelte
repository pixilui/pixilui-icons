<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bookmark-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bookmark-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bookmark-remove .b{animation:pxi-bookmark-remove-b .95s}@keyframes pxi-bookmark-remove-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(1.6px) scale(1.04,.9);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(-8px) scale(.94,1.08);opacity:0}35%,42%{transform:translateY(-7px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{opacity:1}64%{transform:translateY(1px) scale(1.03,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-.3px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bookmark-remove .k{animation:pxi-bookmark-remove-k .95s}@keyframes pxi-bookmark-remove-k{0%,52%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.4,1)}82%{transform:none}}}.pxi-bookmark-remove .b{transform-box:view-box;transform-origin:12px 12px}.pxi-bookmark-remove .k{transform-box:view-box;transform-origin:12px 9.75px}";
  const shapes = "<g class=\"b\"><path d=\"M4.75 6.75A4.25 4.25 0 0 1 9 2.5L15 2.5A4.25 4.25 0 0 1 19.25 6.75L19.25 19.27A1.3 1.3 0 0 1 17.21 20.34L12.91 17.38A1.6 1.6 0 0 0 11.09 17.38L6.79 20.34A1.3 1.3 0 0 1 4.75 19.27Z\"/><path class=\"k\" d=\"M9 9.75L15 9.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bookmark-remove" {css} {shapes} {...props} />
