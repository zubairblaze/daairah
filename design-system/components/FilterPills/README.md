# FilterPills

Pills switch the Work index between Shelf and Spines and filter it by discipline.

- The view toggle (`.ds-seg`) is a pill track. The active half is light with ink text.
- Filters (`.ds-pill`) use `aria-pressed`. The active one fills daairah-red, and exactly one is active ("All" by default).
- The disciplines are Branding, Packaging, Campaigns and Social. Add Film or Web only when there are at least three projects for it.
- Changing a filter re-deals the cards with a short staggered rise (0.8s, 60ms apart). Under reduced motion the cards are swapped instantly.
