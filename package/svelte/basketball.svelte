<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-basketball{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-basketball *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-basketball .b{animation:pxi-basketball-b 1.05s}@keyframes pxi-basketball-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateY(1.2px) scale(1.13,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-1.8px) scale(.97,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(1.2px) scale(1.1,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}86%{transform:translateY(.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-basketball .s{animation:pxi-basketball-s 1.05s}@keyframes pxi-basketball-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(120deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}}.pxi-basketball .b{transform-box:view-box;transform-origin:12px 21.25px}.pxi-basketball .s{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"b\"><path d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><g class=\"s\"><path d=\"M12 2.75V21.25M2.75 12H21.25M5.5 5.5C8.2 9 8.2 15 5.5 18.5M18.5 5.5C15.8 9 15.8 15 18.5 18.5\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="basketball" {css} {shapes} {...props} />
