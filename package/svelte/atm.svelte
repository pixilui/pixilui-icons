<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-atm{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-atm *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-atm .c{animation:pxi-atm-c 1.05s}@keyframes pxi-atm-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(-4px) scale(1,.12)}32%{transform:translateY(-4px) scale(1,.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1,.6)}56%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1,1.07)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-atm .m{animation:pxi-atm-m 1.05s}@keyframes pxi-atm-m{0%,24%{transform:none;animation-timing-function:ease-in-out}32%{transform:translateX(-.6px);animation-timing-function:ease-in-out}40%{transform:translateX(.6px);animation-timing-function:ease-in-out}48%{transform:translateX(-.6px);animation-timing-function:ease-in-out}56%{transform:translateX(.6px);animation-timing-function:ease-in-out}66%{transform:none}}}.pxi-atm .c{transform-box:view-box;transform-origin:12px 6.5px}";
  const shapes = "<path class=\"m\" d=\"M6 10.5H5A2.75 2.75 0 0 1 2.25 7.75V5.25A2.75 2.75 0 0 1 5 2.5H19A2.75 2.75 0 0 1 21.75 5.25V7.75A2.75 2.75 0 0 1 19 10.5H18\"/><path class=\"m\" d=\"M5.5 6.5H18.5\"/><g class=\"c\"><path d=\"M7 6.5V18.5A3 3 0 0 0 10 21.5H14A3 3 0 0 0 17 18.5V6.5\"/><path d=\"M9.75 14.75a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="atm" {css} {shapes} {...props} />
