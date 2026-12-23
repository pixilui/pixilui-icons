<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-nginx{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-nginx *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-nginx .w{animation:pxi-brand-nginx-w 1.05s}@keyframes pxi-brand-nginx-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(1,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:scale(1.05,.99)}96%{transform:scale(1,1)}}}.pxi-brand-nginx .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-nginx path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-nginx path{fill:#009639}";
  const shapes = "<path class=\"w\" d=\"M12 2L3.34 7V17L12 22L20.66 17V7ZM17 15.83C17 16.41 16.46 16.9 15.73 16.9C15.2 16.9 14.6 16.69 14.22 16.23L9.23 10.27V15.82C9.23 16.42 8.75 16.9 8.16 16.9H8.1C7.5 16.9 7.03 16.4 7.03 15.82V8.18C7.03 7.59 7.55 7.1 8.28 7.1C8.81 7.1 9.43 7.31 9.8 7.78L14.77 13.73V8.18C14.77 7.57 15.27 7.1 15.85 7.1H15.91C16.51 7.1 16.99 7.6 16.99 8.18V15.83Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-nginx" {css} {shapes} {...props} />
