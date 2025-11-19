
import './i18n'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

// Enhanced error recovery with DOM safety
const root = createRoot(rootElement, {
  onRecoverableError: (error, errorInfo) => {
    console.warn('Recoverable React error:', error);
    // Prevent DOM manipulation errors from propagating
    if (error.message?.includes('removeChild') || error.message?.includes('Node')) {
      console.warn('DOM manipulation error caught and handled');
      return;
    }
  }
});

// Safe render with comprehensive error handling
function safeRender() {
  try {
    root.render(<App />);
  } catch (error) {
    console.error('Critical render error:', error);
    
    // Enhanced fallback with recovery options
    rootElement.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: center; min-height: 100vh; font-family: system-ui; background: #f8fafc;">
        <div style="text-align: center; padding: 2rem; background: white; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); max-width: 400px;">
          <div style="color: #dc2626; font-size: 2rem; margin-bottom: 1rem;">⚠️</div>
          <h2 style="color: #1f2937; margin-bottom: 1rem;">Application Error</h2>
          <p style="color: #6b7280; margin-bottom: 1.5rem;">The application encountered an error and needs to be reloaded.</p>
          <button onclick="window.location.reload()" style="padding: 12px 24px; background: #3b82f6; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 16px; margin-right: 8px;">
            Reload Page
          </button>
          <button onclick="window.history.back()" style="padding: 12px 24px; background: #6b7280; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 16px;">
            Go Back
          </button>
        </div>
      </div>
    `;
  }
}

// Add global error handler for unhandled DOM errors
window.addEventListener('error', (event) => {
  if (event.error?.message?.includes('removeChild') || event.error?.message?.includes('Node')) {
    console.warn('Global DOM error caught:', event.error);
    event.preventDefault();
    return false;
  }
});

// Add unhandled promise rejection handler
window.addEventListener('unhandledrejection', (event) => {
  if (event.reason?.message?.includes('removeChild') || event.reason?.message?.includes('Node')) {
    console.warn('Unhandled DOM promise rejection caught:', event.reason);
    event.preventDefault();
    return false;
  }
});

// Execute safe render
safeRender();
