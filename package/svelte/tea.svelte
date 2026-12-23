<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-tea{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tea *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tea .t{animation:pxi-tea-t 1.1s}@keyframes pxi-tea-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateY(3.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(-3.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}86%{transform:translateY(.4px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tea .c{animation:pxi-tea-c 1.1s}@keyframes pxi-tea-c{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(.7px) scale(1.02,.95)}42%{transform:none}48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(.7px) scale(1.02,.95)}74%{transform:none}}}.pxi-tea .c{transform-box:view-box;transform-origin:11.5px 20px}";
  const shapes = "<path class=\"c\" d=\"M4 8.5H19V13A7 7 0 0 1 12 20H11A7 7 0 0 1 4 13ZM19 10H19.75A2.25 2.25 0 0 1 19.75 14.5H18.75\"/><g class=\"t\"><path d=\"M7 3H11.5V11\"/><path d=\"M9.5 12A1 1 0 0 1 10.5 11L12.5 11A1 1 0 0 1 13.5 12L13.5 14A1 1 0 0 1 12.5 15L10.5 15A1 1 0 0 1 9.5 14Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="tea" {css} {shapes} {...props} />
