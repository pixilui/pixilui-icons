<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-training{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-training *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-training .c{animation:pxi-training-c .95s}@keyframes pxi-training-c{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}23%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-training .d{animation:pxi-training-d .62s calc(var(--i)*110ms)}@keyframes pxi-training-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-5px) scale(.4);opacity:0}21%,30%{transform:translateY(-6px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{opacity:1}60%{transform:translateY(2px) scale(1.8,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-1px)}100%{transform:translateY(0)}}}.pxi-training [pathLength]{stroke-dasharray:1}";
  const shapes = "<path d=\"M3 3L3 17.5A3.5 3.5 0 0 0 6.5 21L21 21\"/><path class=\"c\" pathLength=\"1\" d=\"M6.75 6C8.5 13 12 16.5 20 17\"/><path class=\"d\" style=\"--i:0\" d=\"M11.2 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.5 6.25L11.51 6.25\"/><path class=\"d\" style=\"--i:1\" d=\"M14.45 9.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.75 9.25L14.76 9.25\"/><path class=\"d\" style=\"--i:2\" d=\"M18.2 11.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.5 11.75L18.51 11.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="training" {css} {shapes} {...props} />
