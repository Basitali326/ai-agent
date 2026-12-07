"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { PermissionGate } from "@/components/guards/PermissionGate";
import { useHealth } from "@/hooks/useHealth";

const TestChatPanel = dynamic(
  () =>
    import("@/components/dashboard/TestChatPanel").then(
      (module) => module.TestChatPanel,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-[32rem] animate-pulse rounded-xl bg-stone-200" />
    ),
  },
);

export default function DashboardPage() {
  const health = useHealth();

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <section className="rounded-xl border border-stone-200 bg-white p-5">
        <h1 className="text-xl font-semibold text-stone-900">Overview</h1>
        <p className="mt-1 text-sm text-stone-500">
          API status refreshes every 15 seconds.
        </p>
        <dl className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-stone-500">Status</dt>
            <dd className="font-medium text-stone-900">
              {health.isLoading
                ? "Checking…"
                : health.isError
                  ? "Unreachable"
                  : (health.data?.status ?? "—")}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-stone-500">Application</dt>
            <dd className="font-medium text-stone-900">
              {health.data?.application ?? "—"}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-stone-500">Version</dt>
            <dd className="font-medium text-stone-900">
              {health.data?.version ?? "—"}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-stone-500">Database</dt>
            <dd className="font-medium text-stone-900">
              {health.data?.database ?? "—"}
            </dd>
          </div>
        </dl>
      </section>

      <ErrorBoundary>
        <PermissionGate
          permission="chat:use"
          fallback={
            <p className="rounded-xl border border-stone-200 bg-white p-5 text-sm text-stone-600">
              Your role can view the dashboard, but not the test chat.
            </p>
          }
        >
          <Suspense
            fallback={
              <div className="h-[32rem] animate-pulse rounded-xl bg-stone-200" />
            }
          >
            <TestChatPanel />
          </Suspense>
        </PermissionGate>
      </ErrorBoundary>
    </div>
  );
}