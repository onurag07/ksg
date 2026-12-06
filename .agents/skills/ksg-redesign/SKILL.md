---
name: ksg-redesign
description: Use when planning, building, or reviewing pages, components, content schemas, or SEO for the KSG India (ksgindia.com) Next.js redesign.
---

# KSG India Redesign Guidelines

1. **Domain scope**: Khan Study Group (`ksgindia.com`) UPSC/IAS coaching platform—GS Foundation & CSAT, Advance Foundation (AFC), KSG Online Learning (KOL), Personalized Mentorship (PMP), AWSDP+, NEEV (NCERT), Optional/Test Series, Current Connect/CIWP, and multi-city centers.
2. **Bilingual & student UX**: design clean responsive layouts for English/Hindi study materials, clear course comparison/fee/schedule structures, and accessible counseling/enquiry flows.
3. **Next.js architecture**: favor Server Components and typed Zod content/form schemas in `src/lib/`, keeping `"use client"` strictly for interactive forms, filters, or media controls.
4. **Quality bars**: enforce semantic HTML landmarks, mobile-first responsiveness, `next/image` optimization, structured SEO metadata, and zero axe-core violations.
