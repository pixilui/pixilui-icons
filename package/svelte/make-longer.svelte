<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-make-longer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-make-longer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-make-longer .b{animation:pxi-make-longer-b .95s}@keyframes pxi-make-longer-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.15,1)}26%{transform:scale(.15,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.04,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-make-longer .c{animation:pxi-make-longer-c .95s}@keyframes pxi-make-longer-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.05,1)}38%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.1,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-make-longer .a{animation:pxi-make-longer-a .95s}@keyframes pxi-make-longer-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(1.03,1)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-make-longer .u{animation:pxi-make-longer-u .95s}@keyframes pxi-make-longer-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-4.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateY(1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(-.4px)}92%{transform:none}}}.pxi-make-longer .a{transform-box:view-box;transform-origin:3px 4.5px}.pxi-make-longer .b{transform-box:view-box;transform-origin:3px 9.5px}.pxi-make-longer .c{transform-box:view-box;transform-origin:3px 17px}";
  const shapes = "<path class=\"a\" d=\"M3 4.5H21\"/><path class=\"b\" d=\"M3 9.5H21\"/><path class=\"c\" d=\"M3 14.5H12M3 19.5H12\"/><path class=\"u\" d=\"M17.5 13.75L17.5 20.25M14.5 17.75L16.86 20.11A0.9 0.9 0 0 0 18.14 20.11L20.5 17.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="make-longer" {css} {shapes} {...props} />
