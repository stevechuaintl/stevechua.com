# Contact (/contact and the shared Contact Steve modal)

h1: Contact Steve
body: The best first step is a short note. Share your name, email, and a little about what you're looking for, and Steve will get back to you.

## Form fields (same in the modal and on /contact)
1. First name (required)
2. Last name (required)
3. Email (required)
4. Inquiry type (required dropdown). Placeholder: "Select one". Options come from `site.config.json` → `contact.inquiryTypes`:
   - One-on-One Coaching
   - Small Group
   - Workshops
   - Seminar & Conference Speaking
5. Message
6. Cloudflare Turnstile check

The CTA that opens the form can preselect the type: the modal takes an `inquiryType` prop, and the page reads `/contact?type=<value>`, e.g. `?type=speaking`.

submit: Send message
success: Thanks, your message was received. Steve will get back to you soon.
language note (small, under the form): Coaching sessions are conducted in English.

closing: If you know your value, you will add value to whatever you touch. If you don't know your value, you will spend the rest of your days looking for it.

## Email Steve receives
subject: `Website inquiry: <Inquiry type> — <First> <Last>`
body starts with `Inquiry type: <label>`, followed by name, email, message, and the page it was sent from.
