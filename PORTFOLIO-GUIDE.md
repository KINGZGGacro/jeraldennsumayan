# Portfolio Guide: Jeraldenn Sumayan, Administrative VA

This guide covers two things: how to turn the portfolio into a Canva PDF, and how to build each of the 7 work samples yourself so you can honestly say you made them.

**Rule for every sample:** use fictional names only, and label each one "Portfolio demonstration, fictional data." Never use real patient information from Dr. Jesus Delgado Memorial Hospital.

---

## Part 1: Canva PDF layout

**Setup:** Canva → Create a design → A4 (portrait), or "Presentation" (16:9) if you'll share it on screen.

**Colors**
| Use | Hex |
|---|---|
| Film black (cover background) | `#05090C` |
| Deep imaging blue (headings, buttons) | `#0B2A3C` |
| X-ray cyan (accents, highlights) | `#0E8FA3` / glow `#5FD4E6` |
| Pale clinical blue (panels) | `#E9F1F4` |
| Off-white (page) | `#F7F9FA` |
| Slate gray (body text) | `#56656F` |

**Cover tip:** your photo already has a black backdrop. Put it on a film-black page with a soft cyan glow behind you, so it blends in like an X-ray light box.

**Fonts:** Cormorant Garamond for headings, Inter (or Montserrat Light) for body text. Body 11–12 pt, headings 28–48 pt.

**Pages (one section per page):**
1. **Cover:** your photo on the right (about 45% of the page), name on the left in large serif text, "Administrative Virtual Assistant · Healthcare Support" above it in small capitals, and your email at the bottom.
2. **About me:** 3 short paragraphs (copy from the website). Add a small photo crop or leave white space.
3. **Services:** 6 boxes in a 2×3 grid. Make Healthcare Administrative Support the navy box so it stands out.
4. **Skills & tools:** two rows of rounded "chips" (Skills, Tools I use).
5. **Professional background:** Dr. Jesus Delgado Memorial Hospital internship with a gold vertical line, then the 6 transferable skills with check marks.
6–12. **Work samples:** one page per project. Left third: title, Objective, Tools, Workflow, Skills. Right two-thirds: a screenshot of the sample you built. Put "Portfolio demonstration, fictional data" at the bottom.
13. **Why work with me:** 4 short points in a 2×2 grid.
14. **Contact:** beige background, "Let's get your admin work organized," your email, LinkedIn/OnlineJobs.ph link.

**Export:** Share → Download → PDF Standard. Keep it under 10 MB for job sites.

> Before you publish: only list tools you've actually used. If you haven't used Microsoft Excel or Canva yet, remove them from the Tools list (in `index.html` and in Canva) or practice with them first.

---

## Part 2: Building each work sample

### Demo 01: Professional email management
**Tool:** a new free Gmail account just for portfolio work (e.g. `jeraldenn.va.portfolio@gmail.com`).

**Steps**
1. Send yourself 10–12 fake emails from a second account (use the sample list below).
2. Create labels: **1-Urgent** (red), **2-Action Needed** (yellow), **3-Waiting Reply** (blue), **4-Reference** (gray).
3. Apply a label to each email. Star anything due today.
4. Create one filter: emails containing "appointment" → label 2-Action Needed.
5. Settings → Advanced → turn on **Templates**. Save the 3 templates below.
6. Reply to 3 emails with templates, then archive everything handled.
7. Screenshot: (a) the messy inbox "before", (b) the labeled inbox "after", (c) one template.

**Sample emails**
| From | Subject |
|---|---|
| Dr. Lim (fictional) | Please move tomorrow's 9 AM patient |
| Bright Smile Dental | Confirm Friday supply delivery |
| Juan Dela Cruz | Can I reschedule my check-up? |
| Clinic Admin | Updated holiday schedule |
| HMO Partner | Request for October patient list |
| Newsletter | Medical supplies promo |

**Templates**
- *Appointment confirmation:* "Hi [Name], this is to confirm your appointment with [Doctor] on [Date] at [Time]. Please arrive 15 minutes early and bring a valid ID. Reply YES to confirm, or let us know if you need another time. Thank you, [Clinic]."
- *Reschedule:* "Hi [Name], thank you for letting us know. The next available slots are [Option 1] and [Option 2]. Which one works best for you?"
- *Follow-up:* "Hi [Name], just following up on my email from [Date] about [Topic]. Please let me know when you have a moment."

**Layout:** before/after screenshots side by side, template below.

---

### Demo 02: Medical appointment scheduling
**Tools:** the working scheduler on your website, **or** Google Calendar + Google Forms.

**Steps (Google version)**
1. Create a Google Form "Clinic Appointment Request": Patient name, Contact number, Preferred date, Preferred time, Department (dropdown), Reason for visit.
2. Link it to a Google Sheet (Responses tab → Sheets icon).
3. Submit 8 fake requests.
4. For each one, create a Google Calendar event: title "[Dept] – [Patient]", colored by department.
5. Add one double-booking on purpose, then fix it and note how you caught it.
6. Screenshot the form, the response sheet and the day view of the calendar.

**Sample departments:** Radiology, Cardiology, Pediatrics, OB-GYN, Orthopedics, General Medicine.
**Sample reasons:** CXR r/o PNA · Follow-up for HTN · Prenatal check-up · Knee pain, r/o fracture · Annual PE · Ultrasound, whole abdomen.

**Layout:** form screenshot left, calendar screenshot right, one line under each explaining the step.

---

### Demo 03: Appointment tracker (Google Sheets)
**Columns:** Patient Name | Contact | Appointment Date | Time | Service | Doctor | Status | Follow-up Date | Remarks

**Steps**
1. Freeze row 1, make it navy with white bold text.
2. **Status** column → Data → Data validation → Dropdown: Pending, Confirmed, Completed, Rescheduled, No-show, Cancelled.
3. Format → Conditional formatting: Completed = green, Pending = yellow, No-show = red, Rescheduled = gray.
4. Date columns → Format → Number → Date.
5. Add 15 rows of fictional data across 2 weeks.
6. Add a filter (Data → Create a filter) and a small summary below:
   `=COUNTIF(G:G,"Completed")`, `=COUNTIF(G:G,"No-show")`, etc.
7. Screenshot with the colors visible.

**Sample rows**
| Patient | Date | Service | Status | Follow-up | Remarks |
|---|---|---|---|---|---|
| Maria Santos | Dec 2 | Chest X-ray | Completed | Dec 9 | Results to Dr. Lim |
| Jose Reyes | Dec 2 | ECG | Confirmed | — | — |
| Ana Cruz | Dec 3 | Ultrasound | Pending | — | Call to confirm |
| Liam Garcia | Dec 3 | Consultation | Rescheduled | Dec 5 | Patient request |
| Grace Tan | Dec 4 | CBC | No-show | Dec 6 | Send reminder |

**Layout:** full-width screenshot, with 3 callouts pointing to the dropdown, the colors and the summary.

---

### Demo 04: Calendar management
**Tool:** Google Calendar (new calendar named "Sample Client – Dr. Reyes Clinic").

**Steps**
1. Create 3 colors: Navy = patient appointments, Yellow = meetings, Green = admin tasks.
2. Add recurring blocks first: Mon/Wed/Fri 9–12 consults, daily 1:00 inbox check.
3. Add one-off items: team meeting Tue 10:00, supplier call Thu 2:00, weekly report Fri 4:00.
4. Add reminders (30 min before) and a location/description on 3 events.
5. Write a short "Weekly summary" email in Google Docs: what's booked, what moved, what needs the client's decision.
6. Screenshot the week view and the summary.

**Layout:** week view large on top, summary note in a beige box below.

---

### Demo 05: Patient follow-up tracker
**Columns:** Patient ID | Patient Name | Last Visit | Follow-up Due | Days Left | Contact Method | Contacted? | Outcome | Next Action

**Steps**
1. Use IDs (P-001, P-002…) and initials-style names to show you protect privacy.
2. **Days Left** formula: `=D2-TODAY()`
3. Conditional formatting on Days Left: less than 0 = red ("overdue"), 0–2 = yellow, more than 2 = no color.
4. Contacted? = checkbox (Insert → Checkbox).
5. Contact Method dropdown: Call, SMS, Email.
6. Add 10 fictional patients, including 2 overdue and 3 due soon.
7. Sort by Follow-up Due and screenshot.

**Layout:** screenshot plus a short "Daily routine" box: 1) sort by due date, 2) contact anyone due in 2 days, 3) log the outcome.

---

### Demo 06: Administrative task tracker
**Tool:** Google Sheets (or Trello free board if you prefer).

**Sheet columns:** Task | Requested By | Date Requested | Due Date | Priority | Status | Notes
1. Priority dropdown: High, Medium, Low. Status dropdown: Pending, Ongoing, Completed.
2. Second tab "Dashboard":
   - `=COUNTIF(Tasks!F:F,"Pending")`, `"Ongoing"`, `"Completed"`
   - Insert → Chart → Pie chart of the three counts.
3. Add 12 fictional tasks (draft holiday notice, scan forms, update supplier list, weekly report…).
4. Screenshot the dashboard and the task list.

**Layout:** dashboard numbers and chart on top, task list below.

---

### Demo 07: Document & file organization
**Tool:** Google Drive.

**Steps**
1. Create the folders:
```
Clinic Admin
├─ 01_Appointments
├─ 02_Patient_Communication
│   └─ Templates
├─ 03_Billing_and_Receipts
├─ 04_Suppliers
├─ 05_Reports
└─ 99_Archive
```
2. Naming rule: `YYYY-MM-DD_Type_Name` (e.g. `2026-11-30_Report_Weekly-Appointments`).
3. Create 10 blank sample files with messy names ("final final report.docx", "scan123.pdf"), take a "before" screenshot, then rename and move them.
4. Write a one-page "Filing Guide" in Google Docs explaining the folders and naming rule.
5. Screenshot before, after, and the filing guide.

**Layout:** before/after side by side, filing guide thumbnail underneath.

---

## Part 3: Using it on job sites

- **OnlineJobs.ph / Upwork profile headline:** "Administrative VA | Healthcare Background | Email, Calendar & Google Sheets Trackers"
- **Short bio:** "Radiologic Technology intern at Dr. Jesus Delgado Memorial Hospital, bringing medical terminology, patient coordination and a careful eye for detail to administrative support. I help clinics and small businesses keep inboxes, calendars and records organized."
- Attach the PDF and link the website once it's online (free option: GitHub Pages or Netlify Drop).
- In applications, mention one specific sample that matches the job, e.g. "I built a patient follow-up tracker that flags overdue follow-ups automatically."

---

## Part 4: Ready-made sample files (in the `samples` folder)

### Appointment tracker → Google Sheets
File: `samples/Appointment-Tracker.xlsx`
1. Open Google Sheets → **File → Import → Upload**, choose the file, then pick **"Create new spreadsheet."**
2. It opens with 3 tabs:
   - **Appointments:** Patient Name, Appointment Date, Appointment Time, Service, Assigned Provider, Appointment Status, Follow-up Date, Remarks. It has dropdowns for Service, Provider and Status, a filter on the header row, a frozen header, and color-coded statuses. Overdue follow-ups turn red.
   - **Summary:** automatic counts (COUNTIF) for total appointments, each status, each provider, and overdue follow-ups.
   - **Lists:** the dropdown options. Edit them here to add a service or provider.
3. Test it: change a status, and the color and Summary counts update.
4. Share → **Anyone with the link → Viewer**, and put that link in your portfolio and applications.

### Weekly schedule → Google Calendar
File: `samples/Weekly-Schedule.ics` (15 events, Nov 30 – Dec 4, 2026, Philippine time, 15-minute reminders)
1. In Google Calendar, first create a new calendar: **Settings → Add calendar → Create new calendar**, named "Sample Clinic Schedule". This keeps it separate from your personal calendar.
2. **Settings → Import & export → Import**, choose the .ics file, and select "Sample Clinic Schedule."
3. Color the events: Clinic hours = blue, Meetings = yellow, Admin tasks = green. Right-click each event and pick a color.
4. Switch to **Week view** and take a screenshot for your portfolio.
