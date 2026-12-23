<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-git-history{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-git-history *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-history .r{animation:pxi-git-history-r 1.15s}@keyframes pxi-git-history-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-372deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(-356deg)}92%{transform:rotate(-360deg)}100%{transform:rotate(-360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-git-history .k{animation:pxi-git-history-k 1.15s}@keyframes pxi-git-history-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-.8px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(3.4px);opacity:0}33%{transform:translateY(-3.6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}64%{transform:translateY(.8px)}82%{transform:none}}}.pxi-git-history .r{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"r\"><path d=\"M3.99 7.38A9.25 9.25 0 1 1 3.31 15.16\"/><path d=\"M3.4 3.6V7.1A.8 .8 0 0 0 4.2 7.9H7.7\"/></g><g class=\"k\"><path d=\"M9.4 12a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z\"/><path d=\"M12 6.9V9.4M12 14.6V17.1\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="git-history" {css} {shapes} {...props} />
