<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-clap{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-clap *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clap .h{animation:pxi-clap-h 1s}@keyframes pxi-clap-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:rotate(-20deg) scale(1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:rotate(7deg) scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:rotate(7deg) scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:rotate(-11deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}70%{transform:rotate(5deg) scale(.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clap .s{animation:pxi-clap-s 1s}@keyframes pxi-clap-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateY(3px) scale(0)}22%{transform:translateY(3px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-2px) scale(1.4);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(3px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-2px) scale(1.3);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translateY(3px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-1px) scale(1.2)}96%{transform:none}}}.pxi-clap .h{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<g class=\"h\"><path d=\"M8.1 14.8L5 11.7A1.4 1.4 0 0 1 7 9.7L9.6 12.3L6.5 9.2A1.4 1.4 0 0 1 8.5 7.2L12.2 10.9L9.6 8.3A1.4 1.4 0 0 1 11.6 6.3L16.4 11.1L16 8.9A1.4 1.4 0 0 1 18.7 8.3L20 13.5A6.2 6.2 0 0 1 9.86 20.24L4.31 14.69A1.3 1.3 0 0 1 6.15 12.85\"/></g><path class=\"s\" style=\"--i:0\" d=\"M14 2.75V4.75\"/><path class=\"s\" style=\"--i:1\" d=\"M18.5 3.5L17.5 5.25\"/><path class=\"s\" style=\"--i:2\" d=\"M9.75 3.25L10.5 4.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="clap" {css} {shapes} {...props} />
