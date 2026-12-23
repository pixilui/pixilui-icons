<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-pizza{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pizza *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pizza .s{animation:pxi-pizza-s .95s}@keyframes pxi-pizza-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(1.4px) rotate(-14deg) scale(1,.95)}28%{transform:translateY(1.4px) rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(-1px) rotate(9deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(-2deg)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pizza .d{animation:pxi-pizza-d .56s calc(var(--i)*90ms)}@keyframes pxi-pizza-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(1px)}58%{transform:translateY(-2px) scale(1.6);animation-timing-function:cubic-bezier(.55,0,1,.45)}86%{transform:translateY(.4px)}100%{transform:translateY(0) scale(1)}}}.pxi-pizza .s{transform-box:view-box;transform-origin:12px 21px}";
  const shapes = "<g class=\"s\"><path d=\"M3.4 7.4C8.8 3.9 15.2 3.9 20.6 7.4L13.3 20.6A1.5 1.5 0 0 1 10.7 20.6Z\"/><path d=\"M5.2 10.6C9.6 8.1 14.4 8.1 18.8 10.6\"/><path class=\"d\" style=\"--i:0\" d=\"M9.45 12.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.75 12.75L9.76 12.75\"/><path class=\"d\" style=\"--i:1\" d=\"M13.45 13a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM13.75 13L13.76 13\"/><path class=\"d\" style=\"--i:2\" d=\"M11.45 16.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.75 16.5L11.76 16.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="pizza" {css} {shapes} {...props} />
