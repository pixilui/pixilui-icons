<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-file-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-check .p{animation:pxi-file-check-p .7s}@keyframes pxi-file-check-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(.8px) scale(1.03,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(.99,1.02)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-check .f{animation:pxi-file-check-f .7s}@keyframes pxi-file-check-f{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.7)}78%{transform:scale(1.06)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-check .c{animation:pxi-file-check-c .7s}@keyframes pxi-file-check-c{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}21%,36%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}37%{opacity:1}70%{stroke-dashoffset:0}}}.pxi-file-check [pathLength]{stroke-dasharray:1}.pxi-file-check .p{transform-box:view-box;transform-origin:12px 21.5px}.pxi-file-check .f{transform-box:view-box;transform-origin:16.5px 5.75px}";
  const shapes = "<g class=\"p\"><path d=\"M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z\"/><path class=\"f\" d=\"M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9\"/><path class=\"c\" pathLength=\"1\" d=\"M8.3 15.1L10.68 17.39A0.3 0.3 0 0 0 11.11 17.38L15.7 12.4\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="file-check" {css} {shapes} {...props} />
