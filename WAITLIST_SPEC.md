# TOUT EN UN - Waiting List Specification

## Purpose

The waiting-list page at `/waitlist` collects qualified leads for the September launch.

The form should be easy to complete on mobile, clear for students and parents, and limited to information needed for follow-up. It must not create an account or collect payment information.

## Form Fields

| Field | Input Type | Required | Allowed Values Or Notes |
| --- | --- | --- | --- |
| Student full name | Text | Yes | Student's first and last name |
| Student phone number | Tel | Yes | Moroccan phone number |
| Parent phone number | Tel | Yes | Used for WhatsApp communication |
| City | Text | Yes | Student's city |
| School | Text | Yes | Student's school |
| Bac track | Select or radio group | Yes | Sciences Physiques-Chimie, SVT |
| Interested subjects | Select or radio group | Yes | Maths, Physique-Chimie, Pack Maths + Physique-Chimie |
| Preferred plan | Select or radio group | Yes | Monthly, 3 months, Full school year, Not decided yet |
| Current level | Select or radio group | Yes | Faible, Moyen, Bon, Très bon |
| Message or difficulties | Textarea | No | Optional context from the student |

The Bac track is profile information only. It must not create separate program logic.

## Validation Rules

### General Rules

- Trim leading and trailing whitespace.
- Show validation messages in French.
- Preserve entered values after a validation error.
- Validate again on the server when lead storage is connected.
- Do not collect passwords, card details, bank details, or payment proof.

### Field-Level Rules

| Field | Validation |
| --- | --- |
| Student full name | Required, 2 to 100 characters |
| Student phone number | Required, accept common Moroccan mobile formats and normalize before storage when a backend is connected |
| Parent phone number | Required, accept common Moroccan mobile formats and normalize before storage when a backend is connected |
| City | Required, 2 to 80 characters |
| School | Required, 2 to 120 characters |
| Bac track | Required, must match one allowed value |
| Interested subjects | Required, must match one allowed value |
| Preferred plan | Required, must match one allowed value |
| Current level | Required, must match one allowed value |
| Message or difficulties | Optional, maximum 800 characters |

Accepted Moroccan mobile formats should include common user-entered variants such as `06XXXXXXXX`, `07XXXXXXXX`, `+2126XXXXXXXX`, and `+2127XXXXXXXX`. The implementation should strip harmless separators before validation and normalize stored values consistently.

## Form Layout

- Use one clear page heading.
- Explain that the information is used to prepare the September launch and contact the family through WhatsApp.
- Group fields into:
  - Student information
  - Program preferences
  - Optional message
- Use a single primary submit button.
- Keep labels visible above inputs.
- Avoid multi-column layouts on narrow screens.

## Success State

After a successful submission:

- Replace the form or show a prominent confirmation panel.
- Confirm that the lead was received.
- Explain that the team will follow up through WhatsApp.
- Do not suggest that an account was created.
- Do not redirect to a dashboard.

Approved success copy is stored in `COPYWRITING.md`.

## Error State

For field errors:

- Show a concise French message near the relevant field.
- Move focus to the first invalid field after submission.

For submission errors:

- Keep the user's entered values.
- Show a general French message.
- Allow retrying the submission.
- Do not expose technical details.

## Lead Data Structure

Use a structure equivalent to:

```json
{
  "studentFullName": "Exemple Nom",
  "studentPhone": "+2126XXXXXXXX",
  "parentPhone": "+2126XXXXXXXX",
  "city": "Casablanca",
  "school": "Nom de l'établissement",
  "bacTrack": "sciences_physiques_chimie",
  "subjectChoice": "pack_maths_physique_chimie",
  "preferredPlan": "three_months",
  "currentLevel": "moyen",
  "message": "Difficultés en mécanique.",
  "source": "website_waitlist",
  "submittedAt": "server-generated timestamp"
}
```

Recommended stored enum values:

| Field | Stored Values |
| --- | --- |
| `bacTrack` | `sciences_physiques_chimie`, `svt` |
| `subjectChoice` | `maths`, `physique_chimie`, `pack_maths_physique_chimie` |
| `preferredPlan` | `monthly`, `three_months`, `full_school_year`, `not_decided` |
| `currentLevel` | `faible`, `moyen`, `bon`, `tres_bon` |

## Optional Supabase Integration Later

Supabase can be added later as the lead-storage service.

Recommended approach:

- Create a dedicated `waitlist_leads` table.
- Submit through a server-side action or API route.
- Keep privileged keys server-side only.
- Allow inserts only through the controlled submission path.
- Prevent public reads and updates.
- Add timestamps on the server.
- Add basic spam protection and rate limiting before production launch.
- Decide retention and privacy wording before collecting production data.

The initial UI contract should remain independent of the storage provider so that another approved lead destination can be used if needed.

