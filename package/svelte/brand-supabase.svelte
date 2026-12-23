<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-supabase{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-supabase *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-supabase .w{animation:pxi-brand-supabase-w .85s}@keyframes pxi-brand-supabase-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(1px,-2.4px)}30%{transform:translate(1px,-2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translate(-.6px,1.4px) scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-.4px)}84%{transform:none}}}.pxi-brand-supabase .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-supabase path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-supabase path{fill:#3FCF8E}";
  const shapes = "<path class=\"w\" d=\"M11.92 2.86C11.9 2.04 10.87 1.69 10.36 2.33L2.64 12.04C1.73 13.19 2.54 14.88 4.01 14.88H11.99L12.08 21.14C12.1 21.96 13.13 22.31 13.64 21.67L21.36 11.96C22.27 10.81 21.46 9.12 19.99 9.12H11.96Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-supabase" {css} {shapes} {...props} />
