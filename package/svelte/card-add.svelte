<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-card-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-card-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-card-add .c{animation:pxi-card-add-c .85s}@keyframes pxi-card-add-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-6px) rotate(-4deg);opacity:0}19%{transform:translateX(-7px) rotate(-8deg);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{opacity:1}52%{transform:translateX(.9px) rotate(1.5deg)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-card-add .s{animation:pxi-card-add-s .85s}@keyframes pxi-card-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:rotate(-90deg) scale(0)}46%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(8deg) scale(1.2)}86%{transform:scale(.98)}}}.pxi-card-add .c{transform-box:view-box;transform-origin:12px 19.75px}";
  const shapes = "<g class=\"c\"><path d=\"M10.75 19.75L7 19.75A4.75 4.75 0 0 1 2.25 15L2.25 9A4.75 4.75 0 0 1 7 4.25L17 4.25A4.75 4.75 0 0 1 21.75 9L21.75 11.25M2.25 9.5H21.75\"/></g><path class=\"s\" d=\"M18 14.75L18 21.25M14.75 18L21.25 18\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="card-add" {css} {shapes} {...props} />
