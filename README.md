# React Component Development Assignment

## 📖 Project Overview
This project demonstrates the development of **two reusable React components** using **TypeScript, Vite, and TailwindCSS**:
1. **InputField** – A reusable form input component with validation, accessibility, and clean design.
2. **DataTable** – A dynamic data table with sorting, filtering, and responsive layout.

The goal of the assignment is to showcase modern React development practices, including:
- Functional components with hooks  
- TypeScript for type safety  
- TailwindCSS for utility-first styling  
- Component reusability and maintainability  

---

## 🛠 Setup Instructions

### 1. Clone or extract the project
If you have the `.zip` file:
```bash
unzip Assignment.zip
cd Assignment
```

If using git:
```bash
git clone <repo-url>
cd Assignment
```

### 2. Install dependencies
Make sure [Node.js](https://nodejs.org/) (LTS) is installed. Then run:
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
The app will be available at:
```
http://localhost:5173
```

### 4. Build for production
```bash
npm run build
npm run preview
```

---

## 🧩 Approach

- **Component-driven architecture**: Each feature is encapsulated in its own component under `src/components/`.
- **InputField**: Implements validation, accessibility (ARIA labels), and clean styling for consistent form handling.
- **DataTable**: Provides sortable and filterable tabular data, designed to adapt to different screen sizes.
- **Styling**: TailwindCSS utilities ensure responsive, modern, and maintainable design.
- **TypeScript**: Enforces type safety, making components robust and easier to extend.
- **Vite**: Offers fast builds and lightning-quick HMR for efficient development.

---

## 📂 Folder Structure

```
Assignment/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── InputFieldDemo.tsx   # Input field demo component
│   │   ├── DataTableDemo.tsx    # Data table demo component
│   ├── App.tsx             # Main app entry
│   ├── App.css             # Component-specific styles
│   ├── index.css           # TailwindCSS entry
│   ├── main.tsx            # React DOM entry
│   └── vite-env.d.ts       # TypeScript Vite declarations
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.ts
```

---

## 🚀 Tech Stack
- **React 18** (with hooks)  
- **TypeScript**  
- **Vite** (bundler)  
- **TailwindCSS** (styling)  
