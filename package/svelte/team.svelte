<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-team{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-team *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-team .l{animation:pxi-team-l .85s}@keyframes pxi-team-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(2.3px,1px) rotate(8deg)}40%{transform:translate(2.3px,1px) rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-.8px) rotate(-2deg)}80%{transform:translateX(.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-team .r{animation:pxi-team-r .85s}@keyframes pxi-team-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-2.3px,1px) rotate(-8deg)}40%{transform:translate(-2.3px,1px) rotate(-8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(.8px) rotate(2deg)}80%{transform:translateX(-.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-team .c{animation:pxi-team-c .85s}@keyframes pxi-team-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(1.2px) scale(1.02,.93)}40%{transform:translateY(1.2px) scale(1.02,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}}.pxi-team .c{transform-box:view-box;transform-origin:12px 19.5px}";
  const shapes = "<path class=\"l\" d=\"M5.75 4.75A2.75 2.75 0 0 0 5.4 10.2M4.4 13.4C2.8 14 1.75 15.4 1.75 17.25\"/><path class=\"r\" d=\"M18.25 4.75A2.75 2.75 0 0 1 18.6 10.2M19.6 13.4C21.2 14 22.25 15.4 22.25 17.25\"/><g class=\"c\"><path class=\"h\" d=\"M8.5 8.25a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0Z\"/><path d=\"M6.25 19.5C6.25 16.4 8.6 14.5 12 14.5C15.4 14.5 17.75 16.4 17.75 19.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="team" {css} {shapes} {...props} />
