# Contract: Forms

**Spec requirements**: FR-031 to FR-035, SC-005.

The field names, options and validation messages below are taken from the reference HTML (`research/page-dumps/`) and from the reference's own `form-validation.js`, captured on 2026-12-19.

**Shared behaviour**:
- Nothing is sent over the network.
- Nothing is persisted.
- Every success state includes the demonstration notice.

## Shared validation rules (`src/lib/validation.js`)

| Validator | Rule (from the reference) | Message (verbatim where the reference has one) |
|---|---|---|
| `required` | Value is non-empty after trimming. Checkbox groups need at least one option ticked | "This field is required." (the jQuery Validate default the reference uses) |
| `workEmail` | Matches the reference email regex. **AND** the domain is not on the free-mail blocklist, **unless** the same form contains a valid, non-blocked company website | "Please enter your work email" |
| `validPhone` | Optional unless required. After removing whitespace, the number matches `^(?:\+(\d{1,4})\s?)?(?:\(?\d{2,5}\)?\|\d{2,5})(?:[\s.-]?)\d{2,6}[\s.-]?\d{2,6}$` | "Please enter a valid phone number!" |
| `validWebsite` | Matches `^(https?://)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}…`, **and** its domain is not on the blocklist | "Please enter a valid website" |
| `consent` | Checkbox is ticked | "Please accept the Privacy Policy to continue." (no reference string exists; this text is recreation-specific, per FR-016) |

**Free-mail blocklist** (verbatim):

> gmail.com, googlemail.com, yahoo.com, yahoo.co.in, yahoo.co.uk, yahoo.in, ymail.com, rocketmail.com, outlook.com, hotmail.com, live.com, msn.com, aol.com, icloud.com, me.com, mac.com, protonmail.com, proton.me, pm.me, mail.com, gmx.com, zoho.com, rediffmail.com, email.com, example.com, test.com, abc.com

**Input handling**:
- Values are trimmed before validation.
- Pasted email addresses with whitespace around them are accepted after trimming.
- Long values wrap or truncate inside the field without breaking the layout.

**When validation runs**: on blur for fields that have been touched, and on submit for all fields.

**After a failed submit**:
1. `ErrorSummary` appears at the top of the form (`role="alert"`, `tabIndex=-1`) and receives focus.
2. It lists one link per invalid field, each pointing to `#<field-id>`.
3. Each invalid field gets `aria-invalid="true"` and an inline message linked through `aria-describedby`.

**Submit lifecycle**: `idle → submitting → success`.
- **submitting** lasts 1200 ms. The button is disabled and shows "Please wait…" (the reference wording).
- A second click during submitting is ignored.

**Demonstration notice** (FR-033), shown in every success state:
> "This is a demonstration form on an unofficial recreation of trackier.com. Your details were not sent to Trackier or stored anywhere."

## Form A: Request Demo (`/request-demo/`, `forms/DemoRequestForm`)

| # | name | Control | Label / placeholder (reference) | Required | Validators |
|---|---|---|---|---|---|
| 1 | `fName` | text | First Name* | yes | required |
| 2 | `lName` | text | Last Name* | yes | required |
| 3 | `website` | url-like text | Company Website* | yes | required, validWebsite |
| 4 | `email` | email | Work Email* | yes | required, workEmail |
| 5 | `company` | text | Company Name* | yes | required |
| 6 | `phoneCountry` + `phone` | select + tel | (country code) / XXXX XXXX XX | no | validPhone |
| 7 | `platformType` | select | "Where did you hear About us?" | no | — |
| 8 | `accountType` | radio | Trackier For Brands (`advertiser`) / Trackier For Ad Agencies / Network (`network`) | always has a value: **`network` is pre-selected**, as on the reference | — |
| 9 | `agree` | checkbox | "I agree to the Privacy Policy and user agreement and to receive email content from Trackier" (Privacy Policy links to trackier.com/privacy-policy) | yes | consent |

**`platformType` options** (verbatim):
- Search Engine (Google, Bing, etc.)
- Social Media (LinkedIn, Facebook, Instagram, etc.)
- Email Campaign
- Referral (Friend, Colleague, or Partner)
- Event or Webinar
- Other

The button reads **SUBMIT**.

The reference's Google reCAPTCHA ("I'm not a robot") between the consent row and SUBMIT is **omitted** (spec FR-031). The vertical space is not reserved; record the omission once in `design-review.md`.

**Success state**: the reference's own post-submit message is not in the static HTML. **Never submit the real reference form to find out**: that would send data to Trackier. Instead, show a "Thank you" heading in the reference's voice, followed by the demonstration notice. This text is recreation-specific under FR-016 and is recorded once in `design-review.md`.

## Form B: Pricing quote wizard (`/pricing/`, `forms/QuoteWizard`)

### Step 1

| name | Control | Label | Required | Options (verbatim) |
|---|---|---|---|---|
| `runPartnerProgram` | radio (pill buttons) | Do you already run/manage a partner program?* | yes | Yes · No |
| `goals` | multi-select dropdown: a disclosure **button** (`aria-expanded`, `aria-controls`) labelled with the placeholder "Select one/more..." or, once chosen, the selected options joined by ", "; it opens a panel of **native checkboxes**. Escape or a click outside closes it and returns focus to the button. The panel opens below the button, styled as the reference select | What’s your primary goal with Trackier?* | yes (at least one) | Improve Attribution Accuracy & Reporting · Increase Conversions/ROAS · Launch Or Scale An Affiliate Program · Automate Campaign Tracking · Expand Partner Base Or Traffic Sources · Reduce CPA/CAC |
| `manageSolution` | text, placeholder "Enter your current solution" | How do you manage campaigns and partners? | no | — |
| `heardFrom` | select, placeholder "Select one…" | How did you hear about Trackier? | no | Search Engine (Google, Bing, etc.) · Social Media (LinkedIn, Facebook, Instagram, etc.) · Email Campaign · Referral (Friend, Colleague, or Partner) · Conference or Event · Other |

The button reads **Get My Quote**. It advances only if step 1 is valid (FR-035).

### Step 2

| name | Control | Label / placeholder | Required | Validators |
|---|---|---|---|---|
| `fName` | text | First Name* / John | yes | required |
| `lName` | text | Last Name* / Doe | yes | required |
| `company` | text | Company Name* / Company | yes | required |
| `phoneCountry` + `phone` | select + tel | Phone / 555 555 5555 | no | validPhone |
| `email` | email | Business Email* / name@company.com | yes | required, workEmail (no website field, so free-mail domains are always rejected) |
| `role` | text | Role / Head of Growth / Performance / Marketing | no | — |

The buttons read **Back** (returns to step 1 with answers kept) and **Request Custom Quote**.

- **While submitting**: "Please wait..." and "One of our specialists will review your details, prepare a custom proposal tailored to the goals you selected, and reach out to you shortly."
- **Success** (verbatim): ✔ **Request Received, Thanks!**, then "We’ve Got Your Details And Will Prepare A Bespoke Pricing Proposal Based On Your Goals. Expect A Tailored Plan That Meets Your Scale And Needs.", followed by the demonstration notice.

## Form C: Chat popup (all pages, `ui/ChatFab` + `forms/ContactPopupForm`)

Captured on 2026-12-20 (`reference/states/chat-popup@1440.png`). On the reference this is a HubSpot form in a cross-origin iframe. It opens in a centred white modal (about 620 px wide) with a close ✕. Intro (verbatim): "We'd love to hear from you! Please fill out the form and we'll get back to you as soon as possible."

| name | Control | Label / placeholder (reference) | Required | Validators |
|---|---|---|---|---|
| `fullName` | text | Full Name* | yes | required |
| `email` | email | Email* | yes | required, plus the reference email regex (format only; the HubSpot form's own domain rules can't be observed, so the work-email blocklist is **not** applied) |
| `phoneCountry` + `phone` | select + tel | Phone Number (visible label) / default +91 | no | validPhone |
| `message` | textarea | Type your Message | no | — |

The button reads **Submit** (navy, centred). The success state is a "Thank you" heading followed by DemoNotice, because the HubSpot success message can't be observed without submitting.
