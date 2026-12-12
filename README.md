# UX-Oleksii-Puzyr-Medly
Bezpečné zvládnutie vynechanej dávky lieku.

# Medly — Medicine Management Application

## 1. Project Overview

**Medly** is a medicine management application designed to help users organize their medication schedules, track daily doses, and access useful information about medicines.

The project focuses on improving the medication management experience through a clear interface, convenient interactions, and multilingual support.

The final prototype was implemented using React and TypeScript. Its development was based on feedback collected during the user testing of the digital prototype created for Assignment 2.

## 2. Main Features

- **Medicine calendar** — view scheduled medicines and navigate between days and weeks.
- **Dose tracking** — mark medicines as taken or skipped.
- **Medicine management** — add medicines and configure their schedules.
- **Medicine search and selection** — browse and select medicines from an improved medicine list.
- **Medicine information** — access updated descriptions, usage information, missed-dose guidance, and precautions.
- **Multiple languages** — switch between Slovak, English, and Russian.
- **Flexible dosage selection** — choose fractional doses, such as 1/4, 1/2, or 3/4 of a tablet.
- **Medicine type selection** — choose between tablets, capsules, liquids, and injections.
- **Barcode / QR code scanning mockup** — a prototype feature simulating barcode or QR code scanning to support faster medicine entry.
- **Customizable reminders** — configure a reminder related to a medical appointment.

## 3. Improvements Based on User Testing

The final prototype includes several improvements based on feedback from the second assignment's user testing of the digital prototype.

The main changes include:

| Identified issue or area for improvement | Implemented change |
| Some buttons did not work correctly | Fixed the functionality of the affected buttons. |
| Calendar interactions needed improvement | Fixed and improved calendar functionality. |
| Medicine type selection did not work correctly | Fixed the buttons for selecting medicine types. |
| Limited language support | Added Slovak, English, and Russian language selection. |
| Dosage selection was too limited | Added fractional dosage options. |
| Adding medicines could be more convenient | Added a simulated barcode / QR code scanning feature. |
| No configurable appointment reminder | Added a configurable reminder field. |
| Medicine information needed updating | Updated medicine information and descriptions. |
| Medicine selection could be clearer | Improved the medicine selection page and search experience. |

These changes were made to address usability issues and improve the overall experience based on feedback from the previous testing stage.

## 4. Technologies Used

- React
- TypeScript
- Vite
- CSS

## 5. Project Structure
src/
├── components/
│   ├── BackButton.tsx
│   ├── DotRow.tsx
│   ├── Icon.tsx
│   ├── MedicineCard.tsx
│   ├── MedicineTypeIcon.tsx
│   └── MedicineCard.tsx
├── pages/
│   ├── AddMedicine.tsx
│   ├── DetailScreen.tsx
│   ├── ListScreen.tsx
│   ├── calendarScreen.tsx
│   └── home.tsx
├── App.tsx
├── data.ts
├── index.css
├── main.tsx
├──types.ts
└── vite-env.d.ts

## 6. Installation and Running

### Prerequisites

Make sure the following tools are installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)

### Installation

1. Clone or download this repository.
2. Open the project folder in a terminal.
3. Install the project dependencies:

npm install

### Start the Development Server

Run the following command:

npm run dev

The terminal will display a local address. Open it in your browser, usually:

http://localhost:

To stop the development server, press `Ctrl + C` in the terminal.

## 7. Final Prototype Video Presentation

A video presentation of the final prototype is available at the following link.

**Video presentation:**

(https://youtu.be/EzfDq3qPE9g?si=smW9z0UhVffRiUMs)

The video demonstrates the main application features, selected problematic or non-standard scenarios, and the responsiveness of the interface.

## 8. Reflection

### Initial Design Decisions

The functional part of the project remained practically unchanged, while the main changes concerned the design and the addition of new features or modifications following user testing.

### Remaining Problems

Despite the improvements, some issues remain unresolved:

Having a database of medications is essential; it is impossible to create a fully functional application that includes a list of drugs without such a database.

### Future Improvements

In the next iteration, I would focus on:

- Conducting another round of user testing to evaluate the implemented changes.
- Improving features based on newly collected user feedback.
- Testing additional edge cases and non-standard user scenarios.
- Further improving usability and accessibility.

## 9. Use of Generative AI

Generative AI was used during the development process as a supporting tool.

- **Tools used:** ChatGPT, FigmaMake
- **Purpose:** Assistance with code organization, component separation, documentation structure, and README preparation.
- **Critical evaluation:** AI-generated suggestions were reviewed rather than accepted automatically. The final implementation, design decisions, and project content were reviewed and adapted according to the project requirements and user testing feedback.

The responsibility for the final implementation, design decisions, and submitted work remains with the author.

## 10. Additional Documentation

- **Git Repository:** (https://github.com/Lothvallen/UX-Oleksii-Puzyr-Medly)
- **FigJam Project:** https://www.figma.com/board/qj7JXSj9AyM0K3dJVxgpZK/UX-Puzyr-Oleksii?node-id=0-1&t=O7tmwiMeSqppf24z-1
- **Figma Design:** https://www.figma.com/design/8oUWpuEqYMzOLSwXO0ebSW/UX-Puzyr-Oleksii---Prototyp?node-id=1-3&t=O7tmwiMeSqppf24z-1
- **Final Prototype Video:** (https://youtu.be/EzfDq3qPE9g?si=smW9z0UhVffRiUMs)

## 11. Disclaimer

Medly is an educational prototype and is not intended to replace professional medical advice, diagnosis, or treatment. Always follow the instructions of a healthcare professional and the official medicine leaflet.
