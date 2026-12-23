<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-opacity{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-opacity *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-opacity .d{animation:pxi-opacity-d .95s}@keyframes pxi-opacity-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(5px);opacity:0}17%,20%{transform:translateY(-6px) scale(.8,1.1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{opacity:1}40%{transform:translateY(.8px) scale(1.12,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(.96,1.05)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-opacity .q{animation:pxi-opacity-q .56s calc(var(--i)*90ms)}@keyframes pxi-opacity-q{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(0)}48%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.5)}100%{transform:scale(1)}}}.pxi-opacity .d{transform-box:view-box;transform-origin:12px 21.6px}";
  const shapes = "<path class=\"d\" d=\"M12 2.75C15.6 6.4 19.25 10.2 19.25 14.4A7.25 7.25 0 0 1 4.75 14.4C4.75 10.2 8.4 6.4 12 2.75Z\"/><path class=\"q\" style=\"--i:2\" d=\"M9.2 12.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.5 12.5L9.51 12.5\"/><path class=\"q\" style=\"--i:3\" d=\"M14.2 12.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.5 12.5L14.51 12.5\"/><path class=\"q\" style=\"--i:1\" d=\"M11.7 15a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 15L12.01 15\"/><path class=\"q\" style=\"--i:0\" d=\"M9.2 17.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.5 17.5L9.51 17.5\"/><path class=\"q\" style=\"--i:1\" d=\"M14.2 17.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.5 17.5L14.51 17.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="opacity" {css} {shapes} {...props} />
