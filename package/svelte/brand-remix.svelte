<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-remix{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-remix *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-remix .a{animation:pxi-brand-remix-a 1s}@keyframes pxi-brand-remix-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(1.6px) skewX(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateX(-.8px) skewX(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-remix .b{animation:pxi-brand-remix-b 1s}@keyframes pxi-brand-remix-b{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-.5px)}80%{transform:none}}}.pxi-brand-remix .a{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-remix path{fill:currentColor;stroke:none}";
  const shapes = "<path class=\"a\" d=\"M19.93 17.42C20.11 19.73 20.11 20.82 20.11 22H14.76C14.76 21.74 14.76 21.51 14.77 21.27C14.78 20.53 14.8 19.75 14.68 18.19C14.52 15.9 13.53 15.39 11.72 15.39H3.31V11.22H11.98C14.27 11.22 15.41 10.53 15.41 8.68C15.41 7.06 14.26 6.08 11.97 6.08H3.31V2H12.93C18.11 2 20.69 4.45 20.69 8.36C20.69 11.29 18.88 13.19 16.43 13.51C18.49 13.93 19.7 15.1 19.93 17.42\"/><path class=\"b\" d=\"M3.31 22V18.89H8.96C9.91 18.89 10.11 19.59 10.11 20.01V22Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-remix" {css} {shapes} {...props} />
