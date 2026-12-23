<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-museum{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-museum *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-museum .c{animation:pxi-museum-c .56s calc(var(--i)*80ms)}@keyframes pxi-museum-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(1,.05)}32%{transform:scale(1,.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1,1.16)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-museum .r{animation:pxi-museum-r .95s}@keyframes pxi-museum-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(5px)}26%{transform:translateY(5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-1.4px) rotate(-3deg)}70%{transform:translateY(.4px) rotate(1deg)}86%{transform:none}}}.pxi-museum .c{transform-box:view-box;transform-origin:12px 17.75px}.pxi-museum .r{transform-box:view-box;transform-origin:12px 8.5px}";
  const shapes = "<path class=\"r\" d=\"M3.5 8.5L10.9 3.6A2 2 0 0 1 13.1 3.6L20.5 8.5Z\"/><path d=\"M2.75 20.75H21.25\"/><path class=\"c\" style=\"--i:0\" d=\"M5.75 11.5L5.75 17.75\"/><path class=\"c\" style=\"--i:1\" d=\"M9.9 11.5L9.9 17.75\"/><path class=\"c\" style=\"--i:2\" d=\"M14.1 11.5L14.1 17.75\"/><path class=\"c\" style=\"--i:3\" d=\"M18.25 11.5L18.25 17.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="museum" {css} {shapes} {...props} />
