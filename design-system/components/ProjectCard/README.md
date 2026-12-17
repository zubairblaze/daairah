# ProjectCard

The shelf card frames a project in its client's own colour, so the Work grid reads as a wall of brands, not a template.

- The frame (`--bg`) is the client's brand colour, with 10px padding and radius-lg corners. Text colour (`--c`) is whichever of ink or white passes 4.5:1 on it.
- The image sits inside with radius-md corners. Use 4:5 or 1:1 aspect ratios and alternate them down a column.
- Discipline tags sit top-left on the image (`.ds-tag`, dark translucent, white text).
- Below the image: an Onest 500 title (a story line, not the client name), a one-line description and the client name on the right.
- Hover scales the image to 106% over 1s, and the ring cursor says "View".
- Shelf columns are staggered (the second starts 14vh lower) and scroll at different speeds.
