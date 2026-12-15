import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "leaflet/dist/leaflet.css";

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Application render failed:", error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <main className="min-h-screen bg-slate-950 text-white p-8">
          <h1 className="text-2xl font-bold text-red-400">The dashboard could not render</h1>
          <p className="mt-3 text-slate-300">A frontend runtime error occurred. Share this message with the developer:</p>
          <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-black p-4 text-sm text-red-200">
            {this.state.error.stack || this.state.error.message}
          </pre>
        </main>
      );
    }

    return this.props.children;
  }
}

function StartupError({ error }) {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-2xl font-bold text-red-400">The dashboard failed to start</h1>
      <p className="mt-3 text-slate-300">The application module could not be loaded. Check the first error below:</p>
      <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-black p-4 text-sm text-red-200">
        {error?.stack || error?.message || String(error)}
      </pre>
    </main>
  );
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Missing required element: <div id="root"></div>');
}

const root = ReactDOM.createRoot(rootElement);

// Render immediately so startup failures never leave a completely blank page.
root.render(
  <main className="min-h-screen bg-slate-950 text-white p-8">
    <p>Starting AI Crime Intelligence Dashboard…</p>
  </main>
);

import("./App.jsx")
  .then(({ default: App }) => {
    root.render(
      <React.StrictMode>
        <AppErrorBoundary>
          <App />
        </AppErrorBoundary>
      </React.StrictMode>
    );
  })
  .catch((error) => {
    console.error("Application startup failed:", error);
    root.render(<StartupError error={error} />);
  });
