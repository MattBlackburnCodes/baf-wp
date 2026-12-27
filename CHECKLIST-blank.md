# Barriga’s & Friends website checklist

## Local redesign

- [ ] Feature the supplied logo with a transparent background and a black, warm white and orange palette.
- [ ] Put the booking inquiry first and remove direct scheduling.
- [ ] Pull photos and social links from [Linktree](https://linktr.ee/barrigasandfriends).
- [ ] Add English and Spanish inquiry forms with an email draft fallback.
- [ ] Include all meats, extras and salsas plus a link to the supplied menu.
- [ ] Add the Google listing, phone, email, updated Venmo, Cash App and social links.
- [ ] Check the carousel, mobile layout and language switch locally.

## Before launch

Copy .env.example to .env.local and restart Vite after changes. All VITE_ values are public in the browser. Never use private keys here.

- [ ] Create or select a [Formspree form](https://formspree.io/) delivering to Barrigasandfriends@gmail.com. Verify the recipient and set VITE_FORMSPREE_ID to the ID after /f/ in the form endpoint.
- [ ] Send approved test inquiries in both languages. Confirm inbox delivery and reply-to, check errors and spam filtering, and verify that the acknowledgment leaves the date pending.
- [ ] Obtain a short, approved cooking clip. Public profiles did not expose playable footage. Save a web-optimized MP4 as public/cooking.mp4 and set VITE_COOKING_VIDEO=/cooking.mp4. Check the hero play and stop buttons and booking player on mobile.
- [ ] Match the [Google listing](https://share.google/DmvQVakeBM8qEoM6h) to its [Place ID](https://developers.google.com/maps/documentation/places/web-service/place-id). Configure [Places UI Kit](https://developers.google.com/maps/documentation/javascript/places-ui-kit/place-details) and Maps JavaScript API with a browser key restricted to the required APIs and site origins. Set VITE_GOOGLE_PLACE_ID and VITE_GOOGLE_MAPS_KEY. Check usage costs and verify the reviews belong to the correct business.
- [ ] Verify the Venmo and Cash App recipient names on mobile before accepting payments.
- [ ] Confirm service area, travel fees, guest minimum, booking lead time, deposit policy and typical response time for a short FAQ.
- [ ] Approve final copy and photos. Keep deployment and domain changes on hold until requested.
