# Design prompt — JIN-OS v4 — Jin Watanabe, product designer

Portfolio site built as a FAKE DESKTOP OPERATING SYSTEM — the whole page is the portfolio.

SYSTEM: Dark desktop (#1D2029) with a sticky translucent MENU BAR at top (mono 12px: system logo ◉ + bold "jin-os", menus File/Windows/Playground/Help, right side battery + local time) and a floating DOCK at bottom (translucent blurred rounded bar; app icons that magnify and lift on hover; separator + restart icon). Desktop background holds fixed app ICONS in a left column (rounded squares with emoji glyphs + mono labels, click focuses windows). All content lives in MAC-STYLE WINDOWS: light paper (#F7F6F2), 12px radii, deep soft shadows, title bars with traffic lights (red closes, green zooms-maximizes, both wired to JS), a centered mono title, and a GRABBEABLE title bar — implement window dragging via mousedown/mousemove on the title bar (position:absolute, track offsets, pointer-events none on body during drag). Windows overlap with different z-indexes; clicking one brings it to front.

WINDOWS: "about_me.txt — read-only" (bio, tag chips, mono status line) · "work_2026 — 4 items, 2.4 GB" (file-list rows: thumbnail, name, one-line outcome with a metric, year) · "contact.mail — replies within 48h" (dashed-rule rows: email/portfolio PDF/elsewhere/speaking + blue compose button) · "playground — do not resize" (experiment tags + a wink: "Yes — this portfolio is itself the experiment. If you dragged this window, it worked."). Types: Space Grotesk for window content, JetBrains Mono for system chrome, labels, and file names. Humor is the personality: deadpan file sizes, an item marked "(haunted)", a status line.

MOBILE: replace the OS with a simple card (bio + email + "open on a bigger screen for the full OS") — the OS is desktop-only by design.

MOTION: dock magnification, icon hover lifts, window drag + focus z-ordering, traffic-light close (display:none). That's it — the illusion is the motion.

ADAPT: any individual's portfolio (designer, engineer, writer). Keep: menu bar + dock + draggable windows triad, file-list work rows with one-metric outcomes, deadpan system copy, and the meta joke that the site is the product.
