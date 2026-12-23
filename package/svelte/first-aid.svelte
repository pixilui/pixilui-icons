<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-first-aid{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-first-aid *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-first-aid .f{animation:pxi-first-aid-f .95s}@keyframes pxi-first-aid-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.08,.8);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(-3px) rotate(-5deg) scale(.95,1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(.6px) rotate(0deg) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.6px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-first-aid .s{animation:pxi-first-aid-s .95s}@keyframes pxi-first-aid-s{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(90deg) scale(1.5)}76%{transform:rotate(90deg) scale(.96)}92%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-first-aid .f{transform-box:view-box;transform-origin:12px 20.75px}";
  const shapes = "<g class=\"f\"><path d=\"M2.5 11A4.25 4.25 0 0 1 6.75 6.75L17.25 6.75A4.25 4.25 0 0 1 21.5 11L21.5 16.5A4.25 4.25 0 0 1 17.25 20.75L6.75 20.75A4.25 4.25 0 0 1 2.5 16.5Z\"/><path d=\"M8 6.75V5.75A2.5 2.5 0 0 1 10.5 3.25H13.5A2.5 2.5 0 0 1 16 5.75V6.75\"/><path class=\"s\" d=\"M12 10.75L12 16.75M9 13.75L15 13.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="first-aid" {css} {shapes} {...props} />
