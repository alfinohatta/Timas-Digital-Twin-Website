# Timas Digital Twin Website

This is a responsive landing page for Timas, an EPCIC contractor, showcasing their services, projects, and digital twin technology. The project is built with Next.js and styled with Tailwind CSS and ShadCN UI components.

## Project Structure

The project is organized as follows:

```
.
├── src
│   ├── app
│   │   ├── globals.css         # Global styles and Tailwind directives
│   │   ├── layout.tsx          # Root layout for the application
│   │   └── page.tsx            # Main page component
│   ├── components
│   │   ├── sections            # Contains all the page sections as components
│   │   ├── ui                  # Reusable UI components from ShadCN
│   │   ├── footer.tsx          # Footer component
│   │   └── header.tsx          # Header component
│   ├── hooks                   # Custom React hooks
│   └── lib
│       └── utils.ts            # Utility functions
├── public                      # Static assets (this folder will be created when you add images)
├── package.json                # Project dependencies and scripts
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
└── tsconfig.json               # TypeScript configuration
```

## Tools and Frameworks

*   **[Next.js](https://nextjs.org/)**: A React framework for building server-side rendered and static web applications.
*   **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
*   **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that compiles to plain JavaScript.
*   **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
*   **[ShadCN UI](https://ui.shadcn.com/)**: A collection of re-usable UI components.
*   **[Lucide React](https://lucide.dev/)**: A library of simply beautiful and consistent icons.

## Local Development

To get the project up and running on your local machine, follow these steps:

### Prerequisites

*   Node.js (v18 or later recommended)
*   npm or yarn

### Installation

1.  Clone the repository to your local machine.
2.  Navigate to the project directory:
    ```bash
    cd <project-directory>
    ```
3.  Install the project dependencies:
    ```bash
    npm install
    ```

### Running the Project

Once the dependencies are installed, you can run the development server:

```bash
npm run dev
```

This will start the development server, typically on [http://localhost:3000](http://localhost:3000). Open this URL in your browser to see the application.

### Building for Production

To create a production-ready build of the application, run:

```bash
npm run build
```

This command will generate an optimized build of your application in the `.next` directory. You can then start the production server with:

```bash
npm run start
```
