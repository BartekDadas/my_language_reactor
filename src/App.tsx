function App() {
    return (
        <div className="w-64 p-4 bg-slate-900 text-white font-sans">
            <h1 className="text-xl font-bold mb-2 text-red-500">Netflix Learner</h1>
            <p className="text-sm text-slate-300 mb-4">
                Interactive language learning over Netflix.
            </p>

            <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm">
                    <input type="checkbox" className="rounded text-red-500 focus:ring-red-500 bg-slate-800 border-slate-700" />
                    <span>Enable Dual Subtitles</span>
                </label>
                <label className="flex items-center space-x-2 text-sm">
                    <input type="checkbox" className="rounded text-red-500 focus:ring-red-500 bg-slate-800 border-slate-700" />
                    <span>Auto-Pause Learning Mode</span>
                </label>
            </div>

            <button className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded text-sm transition-colors">
                Export CSV Vocabulary
            </button>
        </div>
    );
}

export default App;
