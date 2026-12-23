<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-binder{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-binder *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-binder .r{animation:pxi-binder-r .56s calc(var(--i)*80ms)}@keyframes pxi-binder-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateX(-.3px)}100%{transform:translateX(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-binder .c{animation:pxi-binder-c .95s}@keyframes pxi-binder-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:skewY(-4deg) scale(.8,1)}30%{transform:skewY(-4deg) scale(.8,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:skewY(1deg) scale(1.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:none}}}.pxi-binder .c{transform-box:view-box;transform-origin:4px 12px}";
  const shapes = "<g class=\"c\"><path d=\"M4 6.75A4 4 0 0 1 8 2.75L16.5 2.75A4 4 0 0 1 20.5 6.75L20.5 17.25A4 4 0 0 1 16.5 21.25L8 21.25A4 4 0 0 1 4 17.25Z\"/><path class=\"s\" d=\"M9 2.75V21.25\"/><path class=\"l\" d=\"M13 8H16.5\"/></g><path class=\"r\" style=\"--i:0\" d=\"M2.25 7.5H5.5\"/><path class=\"r\" style=\"--i:1\" d=\"M2.25 12H5.5\"/><path class=\"r\" style=\"--i:2\" d=\"M2.25 16.5H5.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="binder" {css} {shapes} {...props} />
