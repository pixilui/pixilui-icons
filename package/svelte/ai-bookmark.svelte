<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-bookmark{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-bookmark *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-bookmark .b{animation:pxi-ai-bookmark-b 1s}@keyframes pxi-ai-bookmark-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-2.4px) scale(.98,.92)}30%{transform:translateY(-2.4px) scale(.98,.92);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(1.4px) scale(1.03,1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-.5px) scale(1,.97)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-bookmark .s{animation:pxi-ai-bookmark-s 1s}@keyframes pxi-ai-bookmark-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(1.4px) rotate(-24deg)}30%{transform:translateY(1.4px) rotate(-24deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(-2.2px) rotate(-24deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(.8px) rotate(98deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-bookmark .b{transform-box:view-box;transform-origin:12px 2.5px}.pxi-ai-bookmark .s{transform-box:view-box;transform-origin:12px 10px}";
  const shapes = "<g class=\"b\"><path d=\"M5 6.25A3.75 3.75 0 0 1 8.75 2.5H15.25A3.75 3.75 0 0 1 19 6.25V20.3A1.1 1.1 0 0 1 17.3 21.2L12.7 17.95A1.2 1.2 0 0 0 11.3 17.95L6.7 21.2A1.1 1.1 0 0 1 5 20.3Z\"/><path class=\"s\" d=\"M12 6.4Q12.72 9.28 15.6 10Q12.72 10.72 12 13.6Q11.28 10.72 8.4 10Q11.28 9.28 12 6.4Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-bookmark" {css} {shapes} {...props} />
