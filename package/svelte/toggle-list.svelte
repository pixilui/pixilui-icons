<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-toggle-list{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-toggle-list *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toggle-list .t{animation:pxi-toggle-list-t .9s}@keyframes pxi-toggle-list-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-90deg)}30%{transform:rotate(-90deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(12deg)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toggle-list .l{animation:pxi-toggle-list-l .8s calc(var(--i)*90ms)}@keyframes pxi-toggle-list-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(-5px) scale(.2,1);opacity:0}36%{transform:translateY(-5px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}70%{transform:translateY(.6px) scale(1.08,1)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-toggle-list .h{animation:pxi-toggle-list-h .9s}@keyframes pxi-toggle-list-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-1px)}30%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateX(.8px)}70%{transform:none}}}";
  const shapes = "<path class=\"t\" d=\"M2.6 4.94A1.14 1.14 0 0 1 4.29 3.94L6.21 5A1.14 1.14 0 0 1 6.21 7L4.29 8.06A1.14 1.14 0 0 1 2.6 7.06Z\"/><path class=\"h\" d=\"M11 6H21\"/><path class=\"l\" style=\"--i:0\" d=\"M11 12H18.5\"/><path class=\"l\" style=\"--i:1\" d=\"M11 18H15.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="toggle-list" {css} {shapes} {...props} />
