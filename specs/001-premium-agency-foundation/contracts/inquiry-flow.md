# Contract: Inquiry Flow

## Purpose

Define the user-facing contract for the inquiry-first contact funnel.

## Entry Point

- Primary route: `/contact`
- Secondary entry: anchored or linked CTA paths from Home, Services, Portfolio, Process, and About

## Required Inputs

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `name` | text | Yes | Full contact name |
| `email` | email | Yes | Must be a valid email format |
| `company` | text | Yes | Company or brand name |
| `projectType` | text/select | Yes | Launch, redesign, product storytelling, or equivalent |
| `goals` | textarea | Yes | Business context and desired outcome |
| `timeline` | select | Yes | Moderate qualification field |
| `budgetRange` | select | Yes | Moderate qualification field |
| `scopeNotes` | textarea | No | Optional additional detail |

## Behavior

- The route must position inquiry submission as the first conversion step.
- The form must collect enough information for a useful follow-up without feeling overly restrictive.
- Validation errors must be clear and field-specific.
- The interface must remain fully usable on mobile and keyboard-only flows.
- Reduced-motion users must not depend on animation to understand form state.

## Success Conditions

- A valid submission produces a complete lead payload with all required fields.
- The user receives immediate confirmation that the inquiry was submitted.
- The inquiry contract remains stable even if backend delivery is added later.

## Future Extensions

- CRM or email transport mapping
- Anti-spam handling
- Follow-up scheduling after qualification
- Richer project scoping inputs
