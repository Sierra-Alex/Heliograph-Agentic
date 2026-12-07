# FaqItem

A single FAQ row: question in B3 Medium with a 32px plus/minus control on the right, and — when `open` — a 1px rule and the answer in B4 body. 16px radius, 1px border, 16px padding; a closed item is 64px tall. This is the Figma `04 AccordionItem`. Compose several inside `FAQs`; that component owns the open/close state.

States (card carries them; the round control keeps its standard fill): hover (7% fill), pressed (15%), focus (purple border plus glow, keyboard only), disabled (`disabled` prop: question and answer at 60%, no toggle). On dark the card fills with 8% white and a 30% white border.
