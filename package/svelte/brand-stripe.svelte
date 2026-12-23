<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-stripe{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-stripe *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-stripe .w{animation:pxi-brand-stripe-w .9s}@keyframes pxi-brand-stripe-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateX(8px);opacity:0}37%{transform:translateX(-8px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}70%{transform:translateX(1.1px)}88%{transform:none}}}.pxi-brand-stripe path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-stripe path{fill:#635BFF}";
  const shapes = "<path class=\"w\" d=\"M13.65 9.62C11.84 8.95 10.85 8.44 10.85 7.62C10.85 6.93 11.42 6.53 12.43 6.53C14.29 6.53 16.2 7.25 17.51 7.89L18.25 3.31C17.21 2.81 15.08 2 12.14 2C10.06 2 8.32 2.54 7.09 3.56C5.8 4.62 5.13 6.16 5.13 8.02C5.13 11.38 7.19 12.81 10.53 14.03C12.68 14.8 13.4 15.34 13.4 16.18C13.4 17 12.7 17.47 11.44 17.47C9.87 17.47 7.3 16.7 5.61 15.71L4.86 20.34C6.31 21.16 8.99 22 11.76 22C13.96 22 15.8 21.48 17.04 20.49C18.42 19.4 19.14 17.79 19.14 15.71C19.14 12.27 17.04 10.84 13.64 9.63Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-stripe" {css} {shapes} {...props} />
