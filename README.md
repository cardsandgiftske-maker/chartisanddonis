# Chartis and Donis — Premium Storefront

This React + Vite project has been refreshed with a commerce-inspired storefront, taking broad layout inspiration from the reference website Mojes Creations (category-led shopping navigation, prominent search/browse behaviour, product discovery cards and clear enquiry pathways). It is an original Chartis and Donis design, not a copy of Mojes Creations.

## Homepage experience
- Burgundy announcement strip and ivory navigation.
- Shop-style hero with primary calls to browse signature designs or request a quotation.
- Shop-by-category grid sourced from the studio's category data.
- Featured promotion for the Signature Wedding Collection 2027.
- Searchable and filterable product/creation grid.
- Product detail modal and direct WhatsApp enquiry links.
- Responsive layouts for desktop and mobile.
- Existing portfolio, categories, admin dashboard, quotation flow, about and contact sections are retained.

## Wedding Minisite Showroom
The main website includes a dedicated Wedding Minisites view with nine live client examples, thumbnail previews, embedded demo modals, direct links to each live site, an overview of RSVP / QR / photo-sharing capabilities, FAQs and a direct quote request path. The homepage, primary navigation and footer all link to the showroom.

## Signature Wedding Collection
The dedicated `/#collection` view contains 24 design concepts across Classic, Luxe, Botanical and Contemporary collections. Review material descriptions and price guidance before publishing or accepting orders. Existing published starting prices are retained; unpriced custom items remain enquiry-led.

## Before publishing
1. Confirm the WhatsApp number, Instagram handle and other contact details in Studio Settings.
2. Replace illustrative sample portfolio photos with actual Chartis and Donis product photography.
3. Review every design description, material specification and price.
4. Install dependencies with `npm install`, then run `npm run dev` for local review and `npm run build` for production.

The reference website was used for general ecommerce structure only. Brand styling, copy, collection and product presentation are specific to Chartis and Donis.


## Premium commerce enhancements
- Product records now support optional KSh starting price, price unit, dimensions and minimum order.
- Admin product editor exposes those fields.
- Product detail view displays the saved specifications.
- Storefront includes a persistent browser-local enquiry basket and favourites.
- Customers can send a combined enquiry basket to the configured WhatsApp number.
- Favourites and basket are stored in the visitor's browser; no customer login or cloud account system is configured.


## December 2026 portfolio additions
- Added 9 real client portfolio entries across invitations, wedding boxes, stationery and signage.
- Added 10 professionally colour-corrected and sharpened portfolio photographs under `public/assets/portfolio/`.
- The two Apostolic Willis invitation photos are grouped in one project gallery.
- Category cover images for invitations, boxes, stationery and signage now use the supplied portfolio photography.
- Image edits are restrained editorial corrections; original designs, text and products are preserved.

- Existing browser catalogues automatically merge in the newly added portfolio entries by ID without replacing previously saved projects.
