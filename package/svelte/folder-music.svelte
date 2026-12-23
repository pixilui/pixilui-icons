<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-folder-music{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-music *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-music .n{animation:pxi-folder-music-n 1.05s}@keyframes pxi-folder-music-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(-1.4px) rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(.4px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1.4px) rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(.4px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-music .f{animation:pxi-folder-music-f 1.05s}@keyframes pxi-folder-music-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(.4px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(-.8px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(.4px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(-.8px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-folder-music .f{transform-box:view-box;transform-origin:12px 20.25px}";
  const shapes = "<path class=\"f\" d=\"M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z\"/><g class=\"n\"><path d=\"M10.6 16V10.75L15 9.9V15.1\"/><path d=\"M7.9 16a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z\"/><path d=\"M12.3 15.1a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="folder-music" {css} {shapes} {...props} />
