import React from "react";
import { Button } from "../core/Button.jsx";
const cx=(...a)=>a.filter(Boolean).join(" ");
// Logos paint through a CSS mask so any single-colour SVG takes the token colour; resolve against the page, not this file.
const abs=src=>{try{return new URL(src,document.baseURI).href;}catch(e){return src;}};
const LOGOS=[
  {src:"assets/customer-logos/coinbase.svg",alt:"Coinbase"},
  {src:"assets/customer-logos/zapier.svg",alt:"Zapier"},
  {src:"assets/customer-logos/perplexity.svg",alt:"Perplexity"}
];

export function PricingCard({planName="Growth",tagline="Make your competition sweat",price="Starts at $0",description="1M monthly events free and $.00028 per event after (volume discounts available). Unlimited reports, 20K monthly session replays, cohorts, and more.",ctaLabel="Get Started",onCtaClick,ctaVariant="primary",showLogos=true,logos=LOGOS,headingTag="h3",className,...props}){
  const H=headingTag;
  return (<div className={cx("pricing-card",className)} {...props}>
    <div className="pricing-card__body">
      <div className="pricing-card__plan">
        <H className="pricing-card__name">{planName}</H>
        {tagline&&<p className="pricing-card__tagline">{tagline}</p>}
      </div>
      <div className="pricing-card__offer-proof">
        <div className="pricing-card__offer">
          <div className="pricing-card__price-block">
            <p className="pricing-card__price">{price}</p>
            {description&&<p className="pricing-card__desc">{description}</p>}
          </div>
          <div><Button variant={ctaVariant} onClick={onCtaClick}>{ctaLabel}</Button></div>
        </div>
        {showLogos&&logos&&logos.length>0&&(<ul className="pricing-card__logos" aria-label="Customers on this plan">
          {logos.map(l=>(<li key={l.src} className="pricing-card__logo" role="img" aria-label={l.alt} style={{"--pc-logo":`url("${abs(l.src)}")`}}/>))}
        </ul>)}
      </div>
    </div>
  </div>);
}
