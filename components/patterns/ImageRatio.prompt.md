# ImageRatio

The image well every card uses: 16px radius, a square-pattern placeholder when empty, and a locked aspect ratio — `1:1` for square panels, `1:2` for the wide banner crop. Drop an `<img>` inside and it covers the well.

Never put a border on it. The 8px of card visible around it is the system's double-radius motif; leave that to the card.


The empty state is the system-wide "image goes here" placeholder. MdProductCards and LgProductCard render it when they have no image, so sections that use those cards (MdProductCardLockup and so on) pick up any change made here.
