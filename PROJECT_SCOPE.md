# TOUT EN UN - Project Scope

## Product Description

TOUT EN UN is a Moroccan EdTech program designed to help Bac students prepare for the school year with structured support in Maths and Physique-Chimie.

The current product version is a public marketing website. Its purpose is to explain the offer, build trust with students and parents, and collect waiting-list leads for the September launch.

## Target Audience

The program targets Moroccan Bac students in:

- Bac Sciences Physiques-Chimie
- Bac SVT

The program covers:

- Maths
- Physique-Chimie

The educational content and program are the same for both tracks. The selected Bac track is used only to understand each lead's profile.

Parents are a secondary audience because they may evaluate the offer and complete payment later. Parents do not receive platform access in the current version.

## Current MVP

The current MVP includes only:

- A premium public landing page
- A waiting list page and form
- Collection of student and parent contact information
- Collection of student profile information
- Clear presentation of the program and pricing
- Calls to action that direct visitors to the waiting list

Current public routes:

- `/`
- `/waitlist`

## Excluded Features

The following are outside the current scope:

- Authentication
- Student accounts
- Parent accounts
- Student dashboard
- Parent dashboard
- Admin dashboard
- Course platform
- Payment gateway or online checkout
- Bank-transfer upload flow
- Live sessions module
- Exercise module
- Protected routes
- Progress tracking
- Notifications system
- Role-based access control

These features must not be scaffolded or implemented unless the scope is formally updated.

## Launch Goal

The goal is to collect qualified leads before the September launch.

The website should encourage students or their parents to join the waiting list by clearly communicating:

- The academic subjects covered
- The structured approach
- The weekly lives
- The corrected exercises
- The student follow-up
- The available pricing plans
- The later WhatsApp follow-up process

The website does not sell online access yet. It creates interest and captures contact details for follow-up.

## Business Assumptions

- The audience is based in Morocco.
- The main communication language on the landing page is French.
- The program serves Bac Sciences Physiques-Chimie and Bac SVT students.
- Both Bac tracks receive the same program content.
- The track field is collected only for lead qualification and profile information.
- Maths and Physique-Chimie can be selected individually or as a pack.
- Payment is not processed on the website.
- Payment will later be completed by bank transfer.
- Payment confirmation and parent communication will happen through WhatsApp.
- The parent phone number is collected for WhatsApp communication only.
- Parent platform access is not part of the MVP.
- The website must prioritize clarity, trust, and waiting-list conversion.

## Pricing Assumptions

### Normal Monthly Pricing

| Offer | Price |
| --- | ---: |
| 1 subject | 149 DH/month |
| Pack Maths + Physique-Chimie | 250 DH/month |

### Launch Pricing

| Offer | Price |
| --- | ---: |
| Per subject | 99 DH/month |

### Three-Month Plan

| Offer | Price |
| --- | ---: |
| Per subject | 119 DH/month |
| 1 subject for 3 months | 357 DH |
| 2 subjects for 3 months | 714 DH |

### Full School Year

| Offer | Price |
| --- | ---: |
| Duration | 9 months |
| Per subject | 99 DH/month |
| 1 subject for 9 months | 891 DH |
| 2 subjects for 9 months | 1782 DH |

## Scope Control Rule

Any request that introduces login, dashboards, payment, course delivery, live-session management, exercises, or protected content requires a deliberate scope update before implementation.

