<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-temperature{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-temperature *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-temperature .m{animation:pxi-temperature-m .95s}@keyframes pxi-temperature-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(1,.1)}28%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1,1.25)}80%{transform:scale(1,.97)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-temperature .t{animation:pxi-temperature-t .95s}@keyframes pxi-temperature-t{0%,40%{transform:none;animation-timing-function:ease-in-out}48%{transform:rotate(-4deg);animation-timing-function:ease-in-out}56%{transform:rotate(4deg);animation-timing-function:ease-in-out}64%{transform:rotate(-2deg);animation-timing-function:ease-in-out}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-temperature .w{animation:pxi-temperature-w .64s calc(var(--i)*80ms)}@keyframes pxi-temperature-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateX(-3px) scale(.2,1);opacity:0}25%,34%{transform:translateX(-5px) scale(.2,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}76%{transform:translateX(1px) scale(1.08,1.3)}100%{transform:translateX(0) scale(1)}}}.pxi-temperature .m{transform-box:view-box;transform-origin:6px 17.75px}.pxi-temperature .t{transform-box:view-box;transform-origin:6px 18px}";
  const shapes = "<path class=\"t\" d=\"M9 14.1V5.75A3 3 0 0 0 3 5.75V14.1A4.75 4.75 0 1 0 9 14.1Z\"/><path class=\"m\" d=\"M6 17.75V9\"/><path class=\"w\" style=\"--i:0\" d=\"M14 7C15.2 5.6 16.3 5.6 17.5 7C18.7 8.4 19.8 8.4 21 7\"/><path class=\"w\" style=\"--i:1\" d=\"M14 12C15.2 10.6 16.3 10.6 17.5 12C18.7 13.4 19.8 13.4 21 12\"/><path class=\"w\" style=\"--i:2\" d=\"M14 17C15.2 15.6 16.3 15.6 17.5 17C18.7 18.4 19.8 18.4 21 17\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="temperature" {css} {shapes} {...props} />
