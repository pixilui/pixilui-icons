<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-file-locked{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-locked *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-locked .s{animation:pxi-file-locked-s .8s}@keyframes pxi-file-locked-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-1.6px) rotate(-14deg)}44%{transform:translateY(-1.6px) rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.4px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-locked .k{animation:pxi-file-locked-k .8s}@keyframes pxi-file-locked-k{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.8px) scale(1.06,.93)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-locked .p{animation:pxi-file-locked-p .8s}@keyframes pxi-file-locked-p{0%,52%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(.6px) scale(1.02,.97)}84%{transform:translateY(-.1px)}}}.pxi-file-locked .p{transform-box:view-box;transform-origin:12px 21.5px}.pxi-file-locked .s{transform-box:view-box;transform-origin:14.1px 13.4px}";
  const shapes = "<g class=\"p\"><path d=\"M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z\"/><path class=\"f\" d=\"M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9\"/></g><g class=\"k\"><path d=\"M8.2 15.2A1.8 1.8 0 0 1 10 13.4L14 13.4A1.8 1.8 0 0 1 15.8 15.2L15.8 16.6A1.8 1.8 0 0 1 14 18.4L10 18.4A1.8 1.8 0 0 1 8.2 16.6Z\"/><path class=\"s\" d=\"M9.9 13.4V12.2A2.1 2.1 0 0 1 14.1 12.2V13.4\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="file-locked" {css} {shapes} {...props} />
