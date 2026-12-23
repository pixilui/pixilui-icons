<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-graphql{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-graphql *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-graphql .n{animation:pxi-brand-graphql-n .56s calc(var(--i)*80ms)}@keyframes pxi-brand-graphql-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-graphql .l{animation:pxi-brand-graphql-l 1.1s}@keyframes pxi-brand-graphql-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-brand-graphql path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-graphql path{fill:#E10098}";
  const shapes = "<path class=\"n\" style=\"--i:0\" d=\"M12 2A1.78 1.78 0 1 0 12 5.56A1.78 1.78 0 1 0 12 2\"/><path class=\"n\" style=\"--i:1\" d=\"M19.12 6.11A1.78 1.78 0 1 0 19.12 9.67A1.78 1.78 0 1 0 19.12 6.11\"/><path class=\"n\" style=\"--i:2\" d=\"M19.12 14.33A1.78 1.78 0 1 0 19.12 17.89A1.78 1.78 0 1 0 19.12 14.33\"/><path class=\"n\" style=\"--i:3\" d=\"M12 18.44A1.78 1.78 0 1 0 12 22A1.78 1.78 0 1 0 12 18.44\"/><path class=\"n\" style=\"--i:4\" d=\"M4.88 14.33A1.78 1.78 0 1 0 4.88 17.89A1.78 1.78 0 1 0 4.88 14.33Z\"/><path class=\"n\" style=\"--i:5\" d=\"M4.88 6.11A1.78 1.78 0 1 0 4.88 9.67A1.78 1.78 0 1 0 4.88 6.11\"/><path class=\"l\" d=\"M12 3.29L4.46 7.65V16.35L12 20.71L19.54 16.35V7.65ZM12 4.63L18.39 15.69H5.62ZM10.85 4.94L5.31 14.53V8.14ZM13.16 4.94L18.7 8.14V14.53ZM6.46 16.53H17.54L12 19.73Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-graphql" {css} {shapes} {...props} />
