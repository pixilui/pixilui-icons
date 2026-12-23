<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-swarm{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-swarm *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swarm .l{animation:pxi-swarm-l .9s}@keyframes pxi-swarm-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(.72)}40%{transform:scale(.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.14)}82%{transform:scale(.98)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swarm .r{animation:pxi-swarm-r .9s}@keyframes pxi-swarm-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-14deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(64deg) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:rotate(60deg)}}}.pxi-swarm .r{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"l\" d=\"M8.5 10.7A2.2 2.2 0 0 1 10.7 8.5L13.3 8.5A2.2 2.2 0 0 1 15.5 10.7L15.5 13.3A2.2 2.2 0 0 1 13.3 15.5L10.7 15.5A2.2 2.2 0 0 1 8.5 13.3Z\"/><g class=\"r\"><path d=\"M10.1 3.25a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z\"/><path d=\"M17.7 7.6a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z\"/><path d=\"M17.7 16.4a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z\"/><path d=\"M10.1 20.75a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z\"/><path d=\"M2.5 16.4a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z\"/><path d=\"M2.5 7.6a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="swarm" {css} {shapes} {...props} />
