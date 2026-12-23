<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-syncing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-syncing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-syncing .a{animation:pxi-syncing-fly .55s}@keyframes pxi-syncing-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(0px,-7px);opacity:0}31%{transform:translate(0px,5.95px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-syncing .c{animation:pxi-syncing-c .55s}@keyframes pxi-syncing-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-1px) scale(1.04)}65%{transform:translateY(.3px)}}:is([data-working],[aria-busy=true]) .pxi-syncing .a{animation:pxi-syncing-loop 1.1s infinite}@keyframes pxi-syncing-loop{0%{transform:translateY(5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:none;opacity:1}70%{transform:none;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}to{transform:translateY(-6px);opacity:0}}}[data-pxi-paused] .pxi-syncing *{animation-play-state:paused!important}";
  const shapes = "<path class=\"c\" d=\"M8 17.75H7A4.75 4.75 0 0 1 6.4 8.3A5.9 5.9 0 0 1 17.9 9.1A4.35 4.35 0 0 1 17.25 17.75H16\"/><g class=\"a\"><path d=\"M12 12L12 21M9 18.25L11.36 20.61A0.9 0.9 0 0 0 12.64 20.61L15 18.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="syncing" {css} {shapes} {...props} />
