
# Online Editor - Project Report

## 1. Project Overview
Online Editor is a browser-based IDE for HTML, CSS, JS, and other file types. It provides a modern, responsive interface for code editing, file management, and live preview, making it ideal for web prototyping, learning, and sharing code.

## 2. Objectives
- Enable instant code editing and preview for web technologies
- Support multiple files and file types
- Provide a beautiful, intuitive UI with advanced features
- Ensure security and extensibility

## 3. Architecture
- **Frontend:** React (functional components, hooks)
- **Editor:** Monaco Editor via `@monaco-editor/react` for syntax highlighting and code intelligence
- **Preview:** Renders user code in a sandboxed iframe for live output
- **File Manager:** Manages files in-memory (add, rename, delete, upload, search)
- **Error Handling:** ErrorBoundary component for runtime error capture and display

## 4. UI/UX Features
- Advanced header with branding, logo, and search
- Themed backgrounds (radial/linear gradients)
- Responsive layout with adjustable (resizable) editor/preview panels
- File manager with grouped file types, icons, and search
- Modern button styles with color transitions and hover effects
- Custom favicon and logo for branding

## 5. Error Handling & Security
- ErrorBoundary displays readable error messages for runtime issues
- Iframe uses `sandbox="allow-scripts"` for security (prevents parent page access)
- No third-party embeds or widgets in the codebase

## 6. Extensibility
- Easily add new file types or UI themes
- Can be extended with cloud storage, code sharing, templates, or authentication
- Modular component structure for maintainability

## 7. Known Issues & Browser Compatibility
- Some browser extensions or external scripts may inject errors (not from your code)
- Edge/Bing browser may require cache clearing or extension disabling for best results
- Chrome recommended for best compatibility

## 8. How to Run
1. Ensure `react-scripts` is installed (`npm install react-scripts@5.0.1`)
2. Run `npm install` to install all dependencies
3. Start the app with `npm start`
4. Open in Chrome for best compatibility

## 9. Screenshots & UI Examples
_Add screenshots of the editor, file manager, and preview here._

## 10. Customization & Future Work
- Add support for more file types (Markdown, JSON, etc.)
- Integrate cloud storage or code sharing
- Add dark mode and more themes
- Implement user authentication and persistent storage

---

For questions or further customization, contact the project maintainer.
