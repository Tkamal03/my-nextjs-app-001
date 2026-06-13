"use client"; // 👈 This one line makes it a Client Component

import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="flex flex-col items-center gap-4 mt-8 p-6 bg-white rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-700">
                Interactive Counter
            </h2>
            <p className="text-5xl font-bold text-blue-600">
                {count}
            </p>
            <div className="flex gap-4">
                <button
                    onClick={() => setCount(count - 1)}
                    className="px-6 py-2 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600"
                >
                    - Minus
                </button>
                <button
                    onClick={() => setCount(count + 1)}
                    className="px-6 py-2 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600"
                >
                    + Plus
                </button>
            </div>
        </div>
    );
}