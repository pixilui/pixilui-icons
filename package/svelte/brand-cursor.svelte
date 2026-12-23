<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-cursor{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-cursor *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-cursor .w{animation:pxi-brand-cursor-w 1s}@keyframes pxi-brand-cursor-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-16deg)}28%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(1deg)}94%{transform:none}}}.pxi-brand-cursor .w{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-cursor path{fill:currentColor;stroke:none}";
  const shapes = "<path class=\"w\" d=\"M11.59 2.11L3.58 6.73A.7 .7 0 0 0 3.23 7.34V16.66C3.23 16.91 3.36 17.14 3.58 17.26L11.58 21.89A.83 .83 0 0 0 12.41 21.89L20.42 17.26A.7 .7 0 0 0 20.77 16.66V7.34A.7 .7 0 0 0 20.42 6.73L12.41 2.11A.84 .84 0 0 0 11.58 2.11M4.21 7.28H19.67C19.89 7.28 20.03 7.52 19.92 7.71L12.19 21.1C12.14 21.19 12 21.15 12 21.05V12.28A.49 .49 0 0 0 11.76 11.85L4.16 7.47C4.07 7.42 4.11 7.28 4.21 7.28\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-cursor" {css} {shapes} {...props} />
