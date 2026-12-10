# Contact (/contact and the shared Contact Steve modal)

h1: Contact Steve
body: The best first step is a short note. Share your name, email, and a little about what you're looking for, and Steve will get back to you.

## Presentation
The form is an email-first popup (modal). The hero "Contact Steve" button and every other Contact Steve CTA open the same modal. `/contact` still works and hosts the same form inline (also the no-JS fallback).

The modal must be accessible: focus trap while open, Esc closes it, backdrop click closes it, focus returns to the opener, body scroll is locked, and it works on mobile (viewport-fit, scrollable if the form is taller than the screen).

## Form fields (same in the modal and on /contact)
1. First name (required)
2. Last name (required)
3. Email (required)
4. Inquiry type (optional dropdown). Placeholder: "Select one". Options come from `site.config.json` → `contact.inquiryTypes`:
   - One-on-One Coaching
   - Small Group
   - Workshops
   - Seminar & Conference Speaking
5. Message (optional)

Required fields are first name, last name, and email only. Inquiry type stays in the form because it fits the four ways Steve works and because CTAs preselect it, but it is optional — a visitor can send a note without choosing a type. When a CTA opens the modal with a type (or `/contact?type=` is used), show that value selected; the visitor may change or clear it.

No visible bot check. No Turnstile widget (its vars stay unset; do not render a widget or load the script). No "I'm not a robot" checkbox. Keep the existing hidden honeypot, time-to-submit, rate limit, and link/length checks on the server — those are not a user-facing bot check.

The CTA that opens the form can preselect the type: the modal takes an `inquiryType` prop, and the page reads `/contact?type=<value>`, e.g. `?type=speaking`.

submit: Send message

## Success and fallback copy (picked server-side by `emailConfigured`)
`emailConfigured` = `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are both set. Compute it on the server and pass only the boolean to the client; never expose the values.

**When emailConfigured is true (normal):**
success: Thanks, your message was received. Steve will get back to you soon.

**When emailConfigured is false (current state; Steve's own Google Workspace sender is pending):**
direct-email line (visible above or under the form, in both the modal and /contact): Prefer email? Write to Steve directly at [stevechuaintl@gmail.com](mailto:stevechuaintl@gmail.com)
- The mailto prefills the subject with the chosen inquiry type: `mailto:stevechuaintl@gmail.com?subject=Website%20inquiry%3A%20<Inquiry type>`. With no type chosen yet, use `?subject=Website%20inquiry`.
success: Thanks, your message has been received. For a faster reply, you can also email [stevechuaintl@gmail.com](mailto:stevechuaintl@gmail.com).
- Never say or imply the message was emailed.
- The address comes from `site.config.json` → `contact.directEmail`; it's public display text, not a secret.
- Keep full submission logging when email is not configured (Turn 4 behavior).

language note (small, under the form): Coaching sessions are conducted in English.

closing: If you know your value, you will add value to whatever you touch. If you don't know your value, you will spend the rest of your days looking for it.

## Email Steve receives
When an inquiry type is chosen: subject `Website inquiry: <Inquiry type> — <First> <Last>`, and the body starts with `Inquiry type: <label>`.
When no inquiry type is chosen: subject `Website inquiry — <First> <Last>`, and the body has no inquiry-type line.
Then name, email, message, and the page it was sent from.
