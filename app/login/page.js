"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "../../lib/supabase";

export default function LoginPage() {
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function checkSession() {
      const {
        data: { session }
      } = await supabase.auth.getSession();

      if (active && session) {
        window.location.href = "/";
      }
    }

    checkSession();

    return () => {
      active = false;
    };
  }, []);

  async function handleLogin(e) {
    e.preventDefault();

    setError("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      setError("Vui lòng nhập đầy đủ email và mật khẩu.");
      return;
    }

    try {
      setLoading(true);

      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password
        });

      if (loginError) {
        throw loginError;
      }

      window.location.href = "/";
    } catch (err) {
      setError(
        err?.message ||
          "Email hoặc mật khẩu không chính xác."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="shop-page">
      <div className="shop-container">

        <div className="shop-card p-5 sm:p-7">

          <div className="text-center">

            <div className="text-5xl">
              🔐
            </div>

            <h1 className="neon mt-3 text-3xl font-black">
              VIPER SHOP
            </h1>

            <p className="mt-2 text-slate-400">
              Đăng nhập tài khoản
            </p>

          </div>

          <form
            onSubmit={handleLogin}
            className="mt-7 space-y-4"
          >

            <div>
              <label className="mb-2 block font-bold">
                📧 Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="Nhập email..."
                className="input-dark"
                autoComplete="email"
              />
            </div>

            <div>
              <label className="mb-2 block font-bold">
                🔐 Mật khẩu
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="Nhập mật khẩu..."
                className="input-dark"
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
                ❌ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-neon w-full px-5 py-4"
            >
              {loading
                ? "ĐANG ĐĂNG NHẬP..."
                : "ĐĂNG NHẬP"}
            </button>

          </form>

          <div className="my-6 border-t border-slate-700" />

          <div className="text-center text-slate-400">
            Chưa có tài khoản?
          </div>

          <Link
            href="/register"
            className="mt-3 block rounded-xl border border-cyan-400/40 bg-slate-950 px-5 py-3 text-center font-bold text-cyan-300 transition hover:border-cyan-300"
          >
            TẠO TÀI KHOẢN
          </Link>

          <Link
            href="/"
            className="mt-4 block text-center text-sm text-slate-500 hover:text-cyan-300"
          >
            ← Quay về trang chủ
          </Link>

        </div>

      </div>
    </main>
  );
}
