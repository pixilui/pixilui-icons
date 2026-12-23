<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-tauri{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-tauri *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-tauri .w{animation:pxi-brand-tauri-w 1.2s}@keyframes pxi-brand-tauri-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(372deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(357deg)}96%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-tauri .d{animation:pxi-brand-tauri-d 1.2s}@keyframes pxi-brand-tauri-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-brand-tauri .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-tauri path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-tauri path{fill:#24C8D8}";
  const shapes = "<g class=\"w\"><path class=\"b\" d=\"M13.59 2A7.27 7.27 0 0 0 6.67 7.12C7.55 6.69 8.49 6.41 9.46 6.3C11.47 3.5 15.62 3.46 17.69 6.22S18.54 12.96 15.29 14.1A5.08 5.08 0 0 1 15.04 16.4A7.25 7.25 0 0 0 17.54 15.38A7.27 7.27 0 0 0 13.59 2ZM8.97 7.6A7.25 7.25 0 0 0 6.45 8.63A7.27 7.27 0 1 0 17.33 16.89A8.5 8.5 0 0 1 14.54 17.7A5.1 5.1 0 1 1 8.69 9.91A5.09 5.1 0 0 1 8.97 7.6Z\"/><path class=\"d\" d=\"M13.66 7.38A1.9 1.9 0 1 0 13.54 11.18A1.9 1.9 0 0 0 13.66 7.38M10.4 12.83A1.9 1.9 0 0 0 8.5 14.73A1.9 1.9 0 0 0 10.4 16.63A1.9 1.9 0 0 0 12.3 14.73A1.9 1.9 0 0 0 10.4 12.83Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-tauri" {css} {shapes} {...props} />
