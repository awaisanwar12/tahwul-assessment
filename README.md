# Tawhul Assessment - Audit Dashboard

## How to Run the Project

1.  **Prerequisites**: Ensure you have Node.js installed on your machine.
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
4.  **Open Application**: The terminal will show a local URL (typically `http://localhost:5173`). Open this link in your browser to view the dashboard.

## How the Code was Built

This project was built using a modern React stack focus on modularity and precision:

*   **Core Framework**: **React** with **Vite** was chosen for its speed and efficient hot-reloading.
*   **Styling Strategy**:
    *   **Tailwind CSS**: Used for layout primitives (flexbox, grid) and general styling utilities.
    *   **Inline Styles**: Applied specifically for components where strict, pixel-perfect dimensions and positioning were required by the assessment specifications (e.g., `width: 1136px`, specific border colors like `#E0E8ED`).
*   **Navigation**: Implemented using `react-router-dom` to manage the Dashboard, Project Details, and Tracking views.
*   **Visualization**: utilized `recharts` for complex visualizations like the Circular Gauge and `lucide-react` for consistent iconography.
*   **Mock Data**: A centralized `mockData.js` file handles all static data, mimicking the structure of a real API response to populate charts, tables, and lists dynamically.

## Assumptions Made

1.  **Pixel Precision**: The provided CSS snippets (specific widths, heights, margins) were interpreted as strict requirements. As a result, many container sizes are fixed rather than fluid.
2.  **Desktop First**: Given the fixed widths (e.g., main containers at `1136px`), the design assumes a desktop resolution.
3.  **Assets**: It is assumed that the specific image assets (e.g., for "Mohamed", "Evidence Icons") exist in the `src/assets` folder as referenced.
4.  **Fonts**: While specific fonts were requested, standard system sans-serif fonts (or Inter via Tailwind) were used as a reliable fallback.

## What I Would Improve with More Time

1.  **Responsiveness**: Refactor fixed pixel dimensions into responsive Tailwind classes (breakpoints) to ensure the application renders beautifully on tablets and mobile devices.
2.  **CSS Abstraction**: Move the extensive inline styles into a custom Tailwind configuration or CSS Modules to cleaner JSX and better separation of concerns.
3.  **Component Reusability**: Further abstract common UI patterns (like the "Box with Title" pattern seen in Leaders/Activities/Compliance) into a generic wrapper component.
4.  **Type Safety**: Migrate the codebase to **TypeScript** to ensure better data validation and developer experience, especially for the data structures used in the grids and charts.
5.  **Testing**: Implement unit and integration tests using Vitest and React Testing Library to verify component rendering and logic.
# tahwul-assessment
