<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-theater-masks{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-theater-masks *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-theater-masks .a{animation:pxi-theater-masks-a 1.15s}@keyframes pxi-theater-masks-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-1px,1px) rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translate(1px,-1px) rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-theater-masks .b{animation:pxi-theater-masks-b 1.15s}@keyframes pxi-theater-masks-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(1px,-1px) rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translate(-.6px,1.4px) rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-theater-masks .a{transform-box:view-box;transform-origin:8.25px 11px}.pxi-theater-masks .b{transform-box:view-box;transform-origin:16.5px 13.5px}";
  const shapes = "<g class=\"a\"><path d=\"M2.75 4C5.75 5.1 10.75 5.1 13.75 4V10.25C13.75 14.25 11.25 16.6 8.25 17.25C5.25 16.6 2.75 14.25 2.75 10.25Z\"/><path d=\"M5.7 8.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6 8.75L6.01 8.75M10.2 8.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10.5 8.75L10.51 8.75\"/><path d=\"M5.75 11.75A3.2 3.2 0 0 0 10.75 11.75\"/></g><g class=\"b\"><path d=\"M16.9 7.4C18.5 7.6 19.9 7.4 21.25 6.9V13.25C21.25 17.25 18.75 19.6 15.75 20.25C14 19.9 12.4 18.9 11.4 17.5\"/><path d=\"M17.6 11.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.9 11.75L17.91 11.75\"/><path d=\"M14.5 16.4A2.75 2.75 0 0 1 18.25 15.6\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="theater-masks" {css} {shapes} {...props} />
