<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-git{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-git *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-git .w{animation:pxi-brand-git-w 1.05s}@keyframes pxi-brand-git-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-14deg)}26%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-4deg)}92%{transform:none}}}.pxi-brand-git .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-git path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-git path{fill:#F03C2E}";
  const shapes = "<path class=\"w\" d=\"M12.91 21.62A1.28 1.28 0 0 1 11.09 21.62L2.38 12.91A1.28 1.28 0 0 1 2.38 11.09L8.37 5.1L10.65 7.38A1.54 1.54 0 0 0 11.45 9.32V14.87A1.54 1.54 0 1 0 12.73 14.87V9.46L14.82 11.55A1.54 1.54 0 1 0 15.73 10.65L13.54 8.45A1.54 1.54 0 0 0 11.55 6.47L9.28 4.19L11.09 2.38A1.28 1.28 0 0 1 12.91 2.38L21.62 11.09A1.28 1.28 0 0 1 21.62 12.91Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-git" {css} {shapes} {...props} />
