# SecureAudit: Bank Cybersecurity Audit Checklist

BINF 711 course project (Winter 2026). An interactive audit platform for a bank that stores, processes or transmits payment card data, mapped to **PCI DSS v4.0.1** and **NIST CSF 2.0**.

Prepared by: Hala Amr, Omar Ahmed, Khadija Mohie, Youssef Magdy

## What's inside

| Section | What it does |
|---|---|
| Dashboard | KPIs, audit progress, status distribution, risk × urgency matrix, critical findings. Click any number to jump to those items. |
| Audit checklist | 50 controls in 10 domains. Search, filter (domain, risk, urgency, status), sort, expand, hide assessed items. |
| Item details | All 13 fields: number, section, TL;DR, standard and control, audit question, simple explanation, key terms, action items (tickable), risk, urgency, justification, exact citations (with page and copy button), status. |
| Live audit mode | One question at a time for the grading session: ask, record the answer and evidence, set the status, go to the next one (arrow keys work). |
| Risk and findings | Every partially compliant or non-compliant control, ordered by urgency, then risk. Owner, remediation status and notes. |
| Analytics | Compliance rate, completion rate, risk, urgency, findings by domain, remediation progress. |
| Executive report | Ten-section management report. Print it or save it as a PDF from the browser's print window. |
| English / Arabic | Full right-to-left layout. Exact standard quotations stay in the original English. |

## Publish on GitHub Pages

1. Create a new **public** repository on GitHub (for example `bank-audit-checklist`).
2. Upload everything in this folder (`index.html`, `README.md`, the `css` and `js` folders) to the root of the repository, keeping the folder structure.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repository-name>/`.

No build step and no server are needed. It's plain HTML, CSS and JavaScript.

## Where assessments are saved

Statuses, notes, evidence, owners and ticked tasks are saved in the browser's **local storage**, so they survive a page refresh.

- They are saved **per browser and per device**. If you audit on one laptop, the results are not on another laptop.
- Clearing browser data, or using a private window, removes them.
- Use **Consultant team → Export assessment (JSON)** to keep a copy, and **Import** to load it on another device.
- **Reset all assessments** clears everything (the checklist content is never changed).

## Content source

All checklist content lives in `js/data.js`, exported from `Bank_Cybersecurity_Audit_Checklist_4.xlsx`. Interface text is in `js/i18n.js`. Sources:

- PCI DSS v4.0.1 (June 2024), PCI SSC Document Library: https://www.pcisecuritystandards.org/document_library
- NIST Cybersecurity Framework 2.0 (NIST CSWP 29, 26 February 2024): https://doi.org/10.6028/NIST.CSWP.29

Page numbers are those printed at the bottom of each page of the standard, not the PDF viewer's page count.
