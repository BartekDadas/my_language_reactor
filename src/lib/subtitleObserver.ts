export interface SubtitleEvent {
    text: string;
    isActive: boolean;
}

type SubtitleCallback = (event: SubtitleEvent) => void;

class SubtitleObserver {
    private observer: MutationObserver | null = null;
    private callbacks: Set<SubtitleCallback> = new Set();
    private isObserving = false;
    private lastObservedText = '';

    constructor() {
        this.handleMutations = this.handleMutations.bind(this);
    }

    public subscribe(callback: SubtitleCallback) {
        this.callbacks.add(callback);
        return () => this.callbacks.delete(callback);
    }

    private emit(event: SubtitleEvent) {
        this.callbacks.forEach((cb) => cb(event));
    }

    public start() {
        if (this.isObserving) return;

        // Netflix container for subtitles
        const targetNode = document.querySelector('.watch-video');
        if (!targetNode) {
            console.warn('Netflix Language Learner: Could not find .watch-video element.');
            setTimeout(() => this.start(), 2000); // Retry later
            return;
        }

        this.observer = new MutationObserver(this.handleMutations);

        // We observe the whole video wrapper to catch when the subtitle container is added/removed
        this.observer.observe(targetNode, {
            childList: true,
            subtree: true,
            characterData: true,
        });

        this.isObserving = true;
        console.log('Netflix Language Learner: Started observing subtitles.');
    }

    public stop() {
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }
        this.isObserving = false;
    }

    private handleMutations() {
        // Look for the actual subtitle container
        const subtitleContainer = document.querySelector('.player-timedtext');

        if (subtitleContainer) {
            // Hide the native subtitles visually but keep them in the DOM
            (subtitleContainer as HTMLElement).style.opacity = '0';
            (subtitleContainer as HTMLElement).style.pointerEvents = 'none';

            // Extract text from the text nodes
            const textNodes = Array.from(subtitleContainer.querySelectorAll('span'));
            const text = textNodes.map(node => node.textContent?.trim() || '').join(' ').trim();

            if (text && text !== this.lastObservedText) {
                this.lastObservedText = text;
                this.emit({ text, isActive: true });
            } else if (!text && this.lastObservedText !== '') {
                this.lastObservedText = '';
                this.emit({ text: '', isActive: false });
            }
        } else {
            if (this.lastObservedText !== '') {
                this.lastObservedText = '';
                this.emit({ text: '', isActive: false });
            }
        }
    }
}

export const subtitleObserver = new SubtitleObserver();
