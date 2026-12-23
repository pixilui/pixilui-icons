<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-skill{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-skill *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-skill .c{animation:pxi-skill-c 1s}@keyframes pxi-skill-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-2.2px) rotate(-5deg)}30%{transform:translateY(-2.2px) rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(1.6px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.4px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-skill .t{animation:pxi-skill-t 1s}@keyframes pxi-skill-t{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateY(1px) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-skill .s{animation:pxi-skill-s 1s}@keyframes pxi-skill-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-40deg) scale(.4)}44%{transform:rotate(-40deg) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(98deg) scale(1.25)}86%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-skill .t{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<path class=\"t\" d=\"M2.25 13.5V17.25A4.25 4.25 0 0 0 6.5 21.5H17.5A4.25 4.25 0 0 0 21.75 17.25V13.5\"/><g class=\"c\"><path d=\"M6 17.5V5.25A3 3 0 0 1 9 2.25H13.4A2 2 0 0 1 14.8 2.85L17.4 5.45A2 2 0 0 1 18 6.85V17.5\"/><path class=\"s\" d=\"M12 7.2Q12.91 10.09 15.8 11Q12.91 11.91 12 14.8Q11.09 11.91 8.2 11Q11.09 10.09 12 7.2Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="skill" {css} {shapes} {...props} />
