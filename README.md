# PSM Consultech — company website

React 19 + Vite + Tailwind CSS 4 + React Router.

## Before going live

Company details in `src/site.js` are copied from the GST and Udyam certificates (sole proprietorship, so no CIN).
If anything changes, update that one file: every page reads from it. Keep the name and address exactly as on the GST certificate.

## Pages (URLs used in registrations)

| Page | URL | Used for |
|---|---|---|
| Home / About | `/`, `/about` | Apple organisation check, D-U-N-S, Razorpay |
| Our apps / app page | `/apps`, `/apps/sagpan` | App Store "Support URL", Play Store website |
| Contact + Grievance Officer | `/contact`, `/contact#grievance` | Razorpay, DLT, IT Rules |
| Privacy Policy | `/privacy-policy` | Play Store, App Store, Razorpay, DLT |
| Terms & Conditions | `/terms` | Razorpay, stores |
| Refund & Cancellation | `/refund-policy` | Razorpay |
| Shipping & Delivery | `/shipping-policy` | Razorpay |
| Child Safety Standards | `/child-safety` | Google Play (social / dating apps) |
| Delete account | `/delete-account` (also `?app=sagpan`) | Google Play Data safety, App Store |

Add a new app in `apps` in `src/site.js`; it appears everywhere automatically.

## Run and deploy

```
npm install
npm run dev      # local
npm run build    # production build in dist/
```

Deploy on Vercel (framework: Vite). `vercel.json` sends every URL to the app so links like `/privacy-policy` work.
Point `psmconsultech.com` to the Vercel project in Vercel → Domains.
