# Design prompt — JIN-OS v4 — Jin Watanabe, product designer

Portfolio site built as a FAKE DESKTOP OPERATING SYSTEM — the whole page is the portfolio.

SYSTEM: Dark desktop (#1D2029) with a sticky translucent MENU BAR at top (mono 12px: system logo ◉ + bold "jin-os", menus File/Windows/Playground/Help, right side battery + local time) and a floating DOCK at bottom (translucent blurred rounded bar; real <button> app icons that magnify and lift on hover/focus and show a dot under open windows; separator + "tidy windows" button). Desktop background holds fixed app ICONS in a left column (buttons: rounded squares with emoji glyphs + mono labels; click opens/focuses windows). All content lives in MAC-STYLE WINDOWS: light paper (#F7F6F2), 12px radii, deep soft shadows, title bars with traffic lights that are real buttons (red closes, green zooms-maximizes, with aria-labels), a centered mono title, and a POINTER-DRAGGABLE title bar — implement dragging with pointerdown/pointermove/pointerup (position:absolute, track offsets, clamp to the desktop, pointer capture). Windows overlap with different z-indexes; focusing one brings it to front and marks its dock icon open. At load the windows are laid out in two tidy rows (about + work on top, contact + playground below) by JS so nothing important is covered; a dock button re-tidies them.

WINDOWS: "about_me.txt — read-only" (h1 bio, tag chips, mono status line) · "work_2026 — 4 items, 2.4 GB" (file-list rows: thumbnail, name, one-line outcome with a metric, year) · "contact.mail — replies within 48h" (dashed-rule rows: email/portfolio PDF/elsewhere/speaking + blue compose link) · "playground — do not resize" (experiment tags + a wink: "Yes — this portfolio is itself the experiment. If you dragged this window, it worked."). Types: Space Grotesk for window content, JetBrains Mono for system chrome, labels, and file names. Humor is the personality: deadpan file sizes, an item marked "(haunted)", a status line.

MOBILE: below 900px the OS chrome is replaced by a simple card (h1 notice, bio, tags, email) — the OS is desktop-only by design; the menu bar hides its menus and clock so it never overflows.

MOTION: dock magnification, icon hover lifts, window drag + focus z-ordering, traffic-light close. That's it — the illusion is the motion.

ADAPT: any individual's portfolio (designer, engineer, writer). Keep: menu bar + dock + draggable windows triad, file-list work rows with one-metric outcomes, deadpan system copy, and the meta joke that the site is the product.
