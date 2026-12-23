<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-phone-missed{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-phone-missed *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-missed .l{animation:pxi-phone-missed-l .9s}@keyframes pxi-phone-missed-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}48%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-missed .t{animation:pxi-phone-missed-t .9s}@keyframes pxi-phone-missed-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translate(-1.5px,-1.5px);opacity:0}13%,38%{transform:translate(2px,2px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{opacity:1}54%{transform:translate(-.8px,-.8px) scale(1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone-missed .h{animation:pxi-phone-missed-h .9s}@keyframes pxi-phone-missed-h{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:rotate(-6deg)}54%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(.6px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:rotate(-.5deg)}}}.pxi-phone-missed [pathLength]{stroke-dasharray:1}.pxi-phone-missed .h{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"h\" d=\"M5.25 3.25H7.4A1.75 1.75 0 0 1 9.06 4.45L10 7.3A1.75 1.75 0 0 1 9.55 9.1L8.1 10.5A13 13 0 0 0 13.5 15.9L14.9 14.45A1.75 1.75 0 0 1 16.7 14L19.55 14.94A1.75 1.75 0 0 1 20.75 16.6V18.75A2 2 0 0 1 18.75 20.75A15.5 15.5 0 0 1 3.25 5.25A2 2 0 0 1 5.25 3.25Z\"/><path class=\"l\" pathLength=\"1\" d=\"M21.75 2.75L17.25 7.25L13.5 3.5\"/><path class=\"t\" d=\"M13.25 7V3.25H17\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="phone-missed" {css} {shapes} {...props} />
