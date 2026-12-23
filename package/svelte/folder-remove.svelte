<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-folder-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-remove .s{animation:pxi-folder-remove-s .9s}@keyframes pxi-folder-remove-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-2.4px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(8px) scale(.5,1);opacity:0}35%{transform:translateX(-8px) scale(.3,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}66%{transform:translateX(1.6px) scale(1.15,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-remove .f{animation:pxi-folder-remove-f .9s}@keyframes pxi-folder-remove-f{0%,22%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:scale(1.08,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(.96,1.07)}74%{transform:none}}}.pxi-folder-remove .f{transform-box:view-box;transform-origin:12px 20.25px}";
  const shapes = "<path class=\"f\" d=\"M2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 16A4.25 4.25 0 0 1 17.25 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16Z\"/><path class=\"s\" d=\"M8.9 13.7L15.1 13.7\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="folder-remove" {css} {shapes} {...props} />
