<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-digitalocean{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-digitalocean *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-digitalocean .a{animation:pxi-brand-digitalocean-a 1.05s}@keyframes pxi-brand-digitalocean-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(-10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-digitalocean .b{animation:pxi-brand-digitalocean-b 1.05s}@keyframes pxi-brand-digitalocean-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-1.4px,1.4px)}36%{transform:translate(-1.4px,1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translate(.5px,-.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-digitalocean .c{animation:pxi-brand-digitalocean-c 1.05s}@keyframes pxi-brand-digitalocean-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-2px)}42%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateX(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}}.pxi-brand-digitalocean .a{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-digitalocean path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-digitalocean path{fill:#0080FF}";
  const shapes = "<path class=\"a\" d=\"M12.03 2C6.51 1.98 2 6.48 2 11.99H5.87C5.87 7.89 9.94 4.72 14.26 6.28A5.79 5.79 0 0 1 17.71 9.74C19.29 14.05 16.11 18.12 12.01 18.12V14.28H8.16V18.14H12V22C18.55 22 23.64 15.68 21.5 8.81C20.57 5.82 18.18 3.44 15.19 2.5A10.67 10.67 0 0 0 12.03 2Z\"/><path class=\"b\" d=\"M8.16 18.13H5.19V21.11H8.16Z\"/><path class=\"c\" d=\"M5.19 18.13V15.65H2.71V18.13Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-digitalocean" {css} {shapes} {...props} />
