<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-mail-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mail-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-check .m{animation:pxi-mail-check-m .85s}@keyframes pxi-mail-check-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(5px) rotate(3deg);opacity:0}21%{transform:translateX(-9px) rotate(-5deg);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{opacity:1}52%{transform:translateX(1px) rotate(1.5deg)}70%{transform:translateX(-.2px) rotate(0deg)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mail-check .k{animation:pxi-mail-check-k .85s}@keyframes pxi-mail-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,48%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}49%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}}.pxi-mail-check [pathLength]{stroke-dasharray:1}.pxi-mail-check .m{transform-box:view-box;transform-origin:12px 19.75px}";
  const shapes = "<g class=\"m\"><path d=\"M11 19.75L6.75 19.75A4.5 4.5 0 0 1 2.25 15.25L2.25 8.75A4.5 4.5 0 0 1 6.75 4.25L17.25 4.25A4.5 4.5 0 0 1 21.75 8.75L21.75 11.25\"/><path d=\"M3.1 6.6L10.58 12.07A2.4 2.4 0 0 0 13.42 12.07L20.9 6.6\"/></g><path class=\"k\" pathLength=\"1\" d=\"M14.15 18.45L16.44 20.65A0.4 0.4 0 0 0 17.02 20.62L21.35 15.35\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="mail-check" {css} {shapes} {...props} />
