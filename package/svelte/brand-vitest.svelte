<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-vitest{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-vitest *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-vitest .w{animation:pxi-brand-vitest-w .95s}@keyframes pxi-brand-vitest-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(-1px) rotate(16deg)}30%{transform:translateY(-1px) rotate(16deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(3deg)}86%{transform:none}}}.pxi-brand-vitest .w{transform-box:view-box;transform-origin:9px 20px}.pxi-brand-vitest path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-vitest path{fill:#00FF74}";
  const shapes = "<path class=\"w\" d=\"M11.62 21.42A.51 .51 0 0 1 10.88 21.58L2.21 15.28A.51 .51 0 0 1 2 14.87V7.27C2 6.85 2.47 6.61 2.81 6.86L8.11 10.71C8.61 11.07 9.3 10.92 9.61 10.38L13.99 2.58A.52 .52 0 0 1 14.44 2.32H21.49A.51 .51 0 0 1 21.93 3.08Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-vitest" {css} {shapes} {...props} />
