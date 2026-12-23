<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cool-face{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cool-face *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cool-face .g{animation:pxi-cool-face-g 1.05s}@keyframes pxi-cool-face-g{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-3px);opacity:0}15%,24%{transform:translateY(-7px) rotate(-13deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{opacity:1}46%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-.8px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cool-face .f{animation:pxi-cool-face-f 1.05s}@keyframes pxi-cool-face-f{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(1.2px) scale(1.03,.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(-.4px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cool-face .m{animation:pxi-cool-face-m 1.05s}@keyframes pxi-cool-face-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.7,.3)}44%{transform:scale(.7,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.15,1.2)}86%{transform:none}}}.pxi-cool-face .f{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"f\"><path d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"m\" d=\"M8.25 15.25A5 5 0 0 0 16 14.4\"/></g><path class=\"g\" d=\"M3.4 8.5H20.6M5.6 8.5V9.4A2.85 2.85 0 0 0 11.3 9.4V8.5M12.7 8.5V9.4A2.85 2.85 0 0 0 18.4 9.4V8.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cool-face" {css} {shapes} {...props} />
