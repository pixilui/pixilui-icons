<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-prompt{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-prompt *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt .c{animation:pxi-prompt-c .9s}@keyframes pxi-prompt-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateX(1.3px)}26%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt .l{animation:pxi-prompt-l .9s}@keyframes pxi-prompt-l{0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}15%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:steps(1)}25%{stroke-dashoffset:.75;opacity:1;animation-timing-function:steps(1)}33%{stroke-dashoffset:.5;animation-timing-function:steps(1)}41%{stroke-dashoffset:.25;animation-timing-function:steps(1)}49%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt .s{animation:pxi-prompt-s .9s}@keyframes pxi-prompt-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-60deg) scale(.5)}50%{transform:rotate(-60deg) scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(90deg) scale(1.22)}88%{transform:rotate(90deg) scale(.97)}100%{transform:rotate(90deg)}}}.pxi-prompt [pathLength]{stroke-dasharray:1}";
  const shapes = "<path d=\"M12.5 4L7 4A4.75 4.75 0 0 0 2.25 8.75L2.25 15.25A4.75 4.75 0 0 0 7 20L17 20A4.75 4.75 0 0 0 21.75 15.25L21.75 11.75\"/><path class=\"c\" d=\"M6.75 9.25L9.01 11.51A0.7 0.7 0 0 1 9.01 12.49L6.75 14.75\"/><path class=\"l\" pathLength=\"1\" d=\"M12.25 14.75H16.5\"/><path class=\"s\" d=\"M18.5 2Q19.4 4.85 22.25 5.75Q19.4 6.65 18.5 9.5Q17.6 6.65 14.75 5.75Q17.6 4.85 18.5 2Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="prompt" {css} {shapes} {...props} />
