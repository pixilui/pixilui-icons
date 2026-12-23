<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-quote-mark{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-quote-mark *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=shown],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-quote-mark .q{animation:pxi-quote-mark-q .55s calc(var(--i)*110ms) both}@keyframes pxi-quote-mark-q{0%{transform:translateY(-6px) rotate(-25deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(.8px) scale(1.06,.9)}}}";
  const shapes = "<path class=\"q\" style=\"--i:0\" d=\"M2.75 6.9A2.4 2.4 0 0 1 5.15 4.5L7.6 4.5A2.4 2.4 0 0 1 10 6.9L10 9.35A2.4 2.4 0 0 1 7.6 11.75L5.15 11.75A2.4 2.4 0 0 1 2.75 9.35ZM10 9V11.25C10 15.5 7.9 18.5 4.25 19.75\"/><path class=\"q\" style=\"--i:1\" d=\"M14 6.9A2.4 2.4 0 0 1 16.4 4.5L18.85 4.5A2.4 2.4 0 0 1 21.25 6.9L21.25 9.35A2.4 2.4 0 0 1 18.85 11.75L16.4 11.75A2.4 2.4 0 0 1 14 9.35ZM21.25 9V11.25C21.25 15.5 19.15 18.5 15.5 19.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="quote-mark" {css} {shapes} {...props} />
