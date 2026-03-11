import React from 'react';
import ReactDOM from 'react-dom/client';
import { Overlay } from './components/Overlay';
import { subtitleObserver } from './lib/subtitleObserver';
import tailwindStyles from './index.css?inline'; // We must inject Tailwind into the Shadow DOM

function initExtension() {
    console.log('Netflix Language Learner: Initializing content script...');

    // 1. Create a host container for our Shadow DOM
    const hostDiv = document.createElement('div');
    hostDiv.id = 'nllp-extension-root';

    // Make sure it sits on top of the Netflix player but respects standard z-indexes
    hostDiv.style.position = 'absolute';
    hostDiv.style.top = '0';
    hostDiv.style.left = '0';
    hostDiv.style.width = '100%';
    hostDiv.style.height = '100%';
    hostDiv.style.zIndex = '99999';
    hostDiv.style.pointerEvents = 'none'; // Let clicks pass through initially

    // Wait for the Netflix video player container to exist before appending
    const checkInterval = setInterval(() => {
        const playerContainer = document.querySelector('.watch-video--player-view');

        if (playerContainer) {
            clearInterval(checkInterval);

            // 2. Attach Shadow DOM to our host
            playerContainer.appendChild(hostDiv);
            const shadowRoot = hostDiv.attachShadow({ mode: 'open' });

            // 3. Inject Tailwind CSS
            const styleSheet = document.createElement('style');
            styleSheet.textContent = tailwindStyles;
            shadowRoot.appendChild(styleSheet);

            // 4. Create an element for React to mount into inside the shadow root
            const reactRoot = document.createElement('div');
            reactRoot.style.width = '100%';
            reactRoot.style.height = '100%';
            shadowRoot.appendChild(reactRoot);

            // 5. Mount React
            ReactDOM.createRoot(reactRoot).render(
                <React.StrictMode>
                    <Overlay />
                </React.StrictMode>
            );

            // 6. Start observing subtitles
            subtitleObserver.start();
            console.log('Netflix Language Learner: UI Overlay mounted successfully.');
        }
    }, 1000);
}

// Ensure it runs after the page has loaded
if (document.readyState === 'complete') {
    initExtension();
} else {
    window.addEventListener('load', initExtension);
}
