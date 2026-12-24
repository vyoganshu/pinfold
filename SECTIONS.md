# Pinfold sections

Use these source files in a React 19 project with TypeScript and Tailwind CSS v4. Merge src and public into your project, checking existing filenames first. Import src/global.css once or merge the styles with your theme. It includes Tailwind preflight, page defaults and the Geist font. Keep the included licenses.

Install dependencies with npm install framer-motion lucide-react @radix-ui/react-slot class-variance-authority

Import the section directly from src/sections. Each component imports its own CSS. See the typed props in its file for all options.

- Hero includes Review and Landscape. Pass title, description and actions to Hero. Use variant="perspective" or "flat". Pass Review as children and Landscape as art.
- Features includes the interactive examples. Try <Features layout="spotlight" playback="scroll" />.
- Pricing accepts a plans array and onChoose handler. Each plan needs name, description, monthly, yearly and features. Replace sample prices and wire your checkout before launch.

See https://github.com/vyoganshu/pinfold/blob/main/src/App.tsx for a working composition. Replace demo imagery for a new brand.
