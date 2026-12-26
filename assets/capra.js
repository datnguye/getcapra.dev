/** A region that scrolls sideways must be reachable by keyboard. */
document$.subscribe(() => requestAnimationFrame(() => document.querySelectorAll('.md-typeset__scrollwrap, .tabbed-labels').forEach((el) => { el.tabIndex = 0; })));
