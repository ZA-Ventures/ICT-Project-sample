# TechFix — Technology Repair Shop

**Tagline:** Your Trusted Technology Repair Partner.

## Group details (complete before submission)
- Group number: ____________________
- Member 1: ____________________ | Registration number: ____________________
- Member 2: ____________________ | Registration number: ____________________
- Member 3: ____________________ | Registration number: ____________________
- Course / Section: ____________________
- Instructor: ____________________
- GitHub repository: ____________________

## Project idea
TechFix is a fictional repair shop website for laptops, mobile phones and desktop computers. Customers can explore services, search and filter by device, calculate a sample repair cost in PKR, and fill out a demo repair request or enquiry.

**This is a frontend demonstration.** The forms validate information and show confirmation on the page. They do not send or store personal information, process payments, or make actual bookings.

## How to open
1. Extract this ZIP.
2. Open the TechFix folder and double-click `index.html`, or open the folder using VS Code.
3. Navigate to all five pages using the shared navigation.

Bootstrap 5.3.9 CSS and bundled JavaScript are included locally in the separate bootstrap folder, using the provided Bootstrap distribution. All five pages link to these local files; the site does not require internet access. No Node.js, backend, API keys, or installation are required.

## Files
- `index.html` — homepage, featured services, illustrative before/after gallery, sample reviews.
- `about.html` — company information, mission, vision, values, fictional team.
- `services.html` — eight services, pricing table, search/filter and cost estimator.
- `contact.html` — repair request and general enquiry forms.
- `faq.html` — FAQ accordion.
- `bootstrap/` — separate Bootstrap 5.3.9 distribution (CSS, JavaScript bundle and source maps).
- `css/style.css` — shared CSS, color variables, layout, responsive design and transitions.
- `js/script.js` — shared JavaScript functions.
- `images/` — original AI-generated repair images and a standalone transparent TechFix logo/mark.

## Functionality and viva explanation
1. **Search and filter:** JavaScript reads the query and selected device, loops through matching cards, and hides unrelated cards using the `hidden` property.
2. **Cost estimator:** A JavaScript object called `prices` stores sample prices by device and service. Device selection populates the available services; selecting a repair displays the relevant price.
3. **Transfer to request form:** A normal URL query string passes the selected device and service to the contact page. The contact page reads it with `URLSearchParams`.
4. **Form validation:** The submit event is prevented with `event.preventDefault()`. Required fields, email, phone, date, and 10-character message are validated. Errors appear beside fields; valid entries show a demo confirmation.
5. **Dark/light mode:** A data attribute on the HTML element changes CSS color variables. Only the theme preference is retained with localStorage when the browser permits it. For directly opened local HTML files, internal links also preserve the selected theme.
6. **FAQ and navigation:** Bootstrap collapse/accordion components provide responsive navigation and expandable answers. Small JavaScript helpers act as a fallback if the local Bootstrap bundle cannot load.

## Bootstrap components
Navbar, responsive grid, cards, buttons, forms, tables, alerts, and accordion. Custom CSS supplies the distinctive premium look.

## Design and AI disclosure
The logo wordmark and geometric mark are original CSS/HTML, and the photography was generated with AI specifically for this fictional project. All customer reviews, team identities, prices and contact information are illustrative. AI was used to assist website design, code and documentation; each member should understand and validate the code before submitting.

## Before final submission
- Fill the group members' details above.
- Each member should contribute at least five real GitHub commits.
- Add member contributions and GitHub link to your final report.
- Capture desktop and mobile screenshots of all five pages.
- Prepare the 4–6 page PDF report and a five-minute demo.
- Rename the ZIP as required: `GroupNo_TechFix.zip` (replace GroupNo with your actual group number).
