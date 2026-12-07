"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function RegisterPage() {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    register.mutate({ name, email, password });
  }

  return (
    <main className="flex min-h-full flex-1 items-center justify-center bg-stone-100 px-4 py-16">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
      >
        <p className="text-sm font-medium text-teal-800">Qiyafa</p>
        <h1 className="mt-1 text-2xl font-semibold text-stone-900">Create an account</h1>
        <label className="mt-6 block text-sm font-medium text-stone-700">
          Name
          <input
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-teal-800"
          />
        </label>
        <label className="mt-4 block text-sm font-medium text-stone-700">
          Email
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-teal-800"
          />
        </label>
        <label className="mt-4 block text-sm font-medium text-stone-700">
          Password
          <input
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-teal-800"
          />
        </label>
        {register.isError ? (
          <p className="mt-4 text-sm text-red-700">{register.error.message}</p>
        ) : null}
        <button
          type="submit"
          disabled={register.isPending}
          className="mt-6 w-full rounded-md bg-teal-800 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          {register.isPending ? "Creating account…" : "Create account"}
        </button>
        <p className="mt-4 text-sm text-stone-600">
          Already registered?{" "}
          <Link href="/login" className="font-medium text-teal-800">
            Sign in
          </Link>
        </p>
      </form>
    </main>
  );
}
