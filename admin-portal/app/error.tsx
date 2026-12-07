"use client";

import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-full max-w-lg flex-1 flex-col justify-center px-6 py-16">
      <p className="text-sm font-medium text-teal-800">Something went wrong</p>
      <h1 className="mt-2 text-2xl font-semibold text-stone-900">
        This page could not be loaded.
      </h1>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-6 w-fit rounded-md bg-teal-800 px-4 py-2 text-sm font-medium text-white"
      >
        Try again
      </button>
    </main>
  );
}
