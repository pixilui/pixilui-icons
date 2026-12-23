<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-escape-key{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-escape-key *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-escape-key .a{animation:pxi-escape-key-a .9s}@keyframes pxi-escape-key-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(3.6px,3.6px) scale(.9);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translate(-8px,-8px);opacity:0}39%{transform:translate(7px,7px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}68%{transform:translate(-1.6px,-1.6px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-escape-key .r{animation:pxi-escape-key-r .9s}@keyframes pxi-escape-key-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(12deg) scale(.92);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:rotate(-10deg) scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(4deg) scale(.99)}82%{transform:none}}}.pxi-escape-key .r{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"r\" d=\"M11 2.8A9.25 9.25 0 1 1 2.8 11\"/><path class=\"a\" d=\"M12 12L3.4 3.4M3 7.25L3 3.8A0.8 0.8 0 0 1 3.8 3L7.25 3\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="escape-key" {css} {shapes} {...props} />
