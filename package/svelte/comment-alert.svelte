<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-comment-alert{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-comment-alert *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-alert .e{animation:pxi-comment-alert-e .95s}@keyframes pxi-comment-alert-e{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateY(1.6px) scale(1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(1.6px) scale(1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-alert .b{animation:pxi-comment-alert-b .95s}@keyframes pxi-comment-alert-b{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(1.4px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-.6px)}46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(1.4px) scale(1.05,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.4px)}86%{transform:none}}}.pxi-comment-alert .b{transform-box:view-box;transform-origin:12px 20.5px}";
  const shapes = "<g class=\"b\"><path d=\"M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z\"/></g><g class=\"e\"><path d=\"M12 6.75V11\"/><path d=\"M11.7 14.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 14.4L12.01 14.4\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="comment-alert" {css} {shapes} {...props} />
