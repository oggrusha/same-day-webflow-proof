# QA Checklist

## Mobile

- Check homepage at 375px, 390px, 768px, and desktop width.
- Confirm no horizontal scrolling.
- Confirm sticky header does not cover section anchors.
- Confirm CTAs remain at least 44px tall.

## Links

- Check homepage navigation links.
- Check all five case card links.
- Check each case page back link.
- Check GitHub profile link.

## Forms And Mailto

- Confirm mailto opens from the hero CTA.
- Confirm final CTA mailto includes a useful subject/body.
- Confirm case-page mailto subject matches the case title.
- Replace placeholder email before sending applications.

## Performance

- Run `npm run build`.
- Avoid adding heavy animation libraries.
- Avoid loading third-party scripts unless a real client scope requires them.
- Keep all proof visuals CSS-based unless real assets are supplied.

## Accessibility

- Use keyboard Tab through header, CTAs, case links, and contact links.
- Confirm visible focus states.
- Confirm headings follow a logical order.
- Confirm text contrast is readable on dark surfaces.

## SEO Metadata

- Confirm homepage title and description.
- Confirm each case page has a specific title and description.
- Update `metadataBase` in `app/layout.tsx` after production deployment.

## No Secrets

- Do not commit `.env*` files.
- Do not include Webflow, Shopify, GitHub, Vercel, analytics, or email credentials.
- Do not paste client access tokens into documentation or screenshots.

## Deployment

- Run `npm test`.
- Run `npm run lint`.
- Run `npm run build`.
- Deploy to Vercel.
- Open the production URL and check all application links.
