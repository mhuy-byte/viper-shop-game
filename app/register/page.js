"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "../../lib/supabase";

export default function RegisterPage() {
  const supabase = createClient();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleRegister(e) {
    e.preventDefault();

    setError("");
    setMessage("");

    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanUsername) {
      setError("Vui lòng nhập tên tài khoản.");
      return;
    }

    if (cleanUsername.length < 3) {
      setError("Tên tài khoản phải có ít nhất 3 ký tự.");
      return;
    }

    if (!cleanEmail) {
      setError("Vui lòng nhập email.");
      return;
    }

    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Mật khẩu nhập lại không giống nhau.");
      return;
    }

    try {
      setLoading(true);

      const { data, error: signUpError } =
        await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: {
              username: cleanUsername
            }
          }
        });

      if (signUpError) {
        throw signUpError;
      }

      if (data.session) {
        window.location.href = "/";
        return;
      }

      setMessage(
        "Đăng ký thành công. Hãy kiểm tra email để xác nhận tài khoản nếu hệ thống yêu cầu."
      );

      setUsername("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(
        err?.message || "Không thể tạo tài khoản."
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
              🎮
            </div>

            <h1 className="neon mt-3 text-3xl font-black">
              VIPER SHOP
            </h1>

            <p className="mt-2 text-slate-400">
              Tạo tài khoản mới
            </p>

          </div>

          <form
            onSubmit={handleRegister}
            className="mt-7 space-y-4"
          >

            <div>
              <label className="mb-2 block font-bold">
                👤 Tên tài khoản
              </label>

              <input
                type="text"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
                placeholder="Nhập tên tài khoản..."
                className="input-dark"
                autoComplete="username"
              />
            </div>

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
                placeholder="Ít nhất 6 ký tự..."
                className="input-dark"
                autoComplete="new-password"
              />
            </div>

            <div>
              <label className="mb-2 block font-bold">
                🔐 Nhập lại mật khẩu
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                placeholder="Nhập lại mật khẩu..."
                className="input-dark"
                autoComplete="new-password"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
                ❌ {error}
              </div>
            )}

            {message && (
              <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-300">
                ✅ {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-neon w-full px-5 py-4"
            >
              {loading
                ? "ĐANG TẠO TÀI KHOẢN..."
                : "ĐĂNG KÝ"}
            </button>

          </form>

          <div className="my-6 border-t border-slate-700" />

          <div className="text-center text-slate-400">
            Đã có tài khoản?
          </div>

          <Link
            href="/login"
            className="mt-3 block rounded-xl border border-cyan-400/40 bg-slate-950 px-5 py-3 text-center font-bold text-cyan-300 transition hover:border-cyan-300"
          >
            ĐĂNG NHẬP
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
