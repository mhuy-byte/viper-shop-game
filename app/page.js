"use client";

import { useState } from "react";

export default function Home() {
  const [adminClicks, setAdminClicks] = useState(0);
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");

  function handleAdminSecret() {
    const next = adminClicks + 1;

    setAdminClicks(next);

    if (next >= 8) {
      setShowAdmin(true);
      setAdminClicks(0);
    }
  }

  function loginAdmin() {
    if (adminPassword === "30911") {
      window.location.href = "/admin";
      return;
    }

    setAdminError("Mật khẩu quản trị không chính xác.");
  }

  return (
    <main className="shop-page">
      <div className="shop-container">
        <div className="shop-card overflow-hidden">

          {/* HEADER */}
          <header className="px-5 pt-5">
            <nav className="panel px-4 py-4">
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[16px] font-bold">
                <a
                  href="/"
                  className="neon transition hover:opacity-80"
                >
                  Trang Chủ
                </a>

                <a
                  href="/shop"
                  className="transition hover:text-cyan-300"
                >
                  🎮 Gói Nạp
                </a>

                <a
                  href="/wallet"
                  className="transition hover:text-cyan-300"
                >
                  💳 Nạp Ví
                </a>

                <a
                  href="/history"
                  className="transition hover:text-cyan-300"
                >
                  📜 Lịch Sử
                </a>

                <a
                  href="/login"
                  className="text-pink-400 transition hover:text-pink-300"
                >
                  Đăng Nhập
                </a>
              </div>
            </nav>
          </header>

          {/* HERO */}
          <section className="px-5 pt-8">
            <div className="panel px-6 py-10 text-center">
              <div className="mb-4 text-5xl">
                🎮
              </div>

              <h1 className="neon text-4xl font-black leading-tight sm:text-5xl">
                VIPER SHOP
              </h1>

              <p className="mt-3 text-xl font-bold text-white">
                HỆ THỐNG NẠP GAME
              </p>

              <p className="mx-auto mt-4 max-w-md leading-7 text-slate-400">
                Nạp game nhanh chóng, quản lý đơn hàng rõ ràng
                và thanh toán bằng số dư ví của bạn.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href="/shop"
                  className="btn-neon px-7 py-4 text-center"
                >
                  🎮 MUA GÓI GAME
                </a>

                <a
                  href="/wallet"
                  className="rounded-xl border border-cyan-400/50 bg-slate-950 px-7 py-4 text-center font-bold text-cyan-300 transition hover:border-cyan-300"
                >
                  💳 NẠP TIỀN VÀO VÍ
                </a>
              </div>
            </div>
          </section>

          {/* SERVICES */}
          <section className="px-5 pt-6">
            <div className="grid gap-4">

              <a
                href="/shop"
                className="panel block p-6 transition hover:-translate-y-1 hover:border-cyan-400"
              >
                <div className="mb-2 text-3xl">🎮</div>

                <h2 className="text-xl font-black neon">
                  Mua Gói Nạp Game
                </h2>

                <p className="mt-2 leading-6 text-slate-400">
                  Chọn game, nhập thông tin tài khoản và
                  mua gói vật phẩm bằng số dư ví.
                </p>
              </a>

              <a
                href="/wallet"
                className="panel block p-6 transition hover:-translate-y-1 hover:border-cyan-400"
              >
                <div className="mb-2 text-3xl">💳</div>

                <h2 className="text-xl font-black neon">
                  Nạp Tiền Vào Ví
                </h2>

                <p className="mt-2 leading-6 text-slate-400">
                  Nạp bằng chuyển khoản ngân hàng hoặc
                  thẻ cào điện thoại.
                </p>
              </a>

              <a
                href="/history"
                className="panel block p-6 transition hover:-translate-y-1 hover:border-cyan-400"
              >
                <div className="mb-2 text-3xl">📜</div>

                <h2 className="text-xl font-black neon">
                  Lịch Sử Giao Dịch
                </h2>

                <p className="mt-2 leading-6 text-slate-400">
                  Theo dõi đơn nạp ví và đơn mua game,
                  bao gồm đơn đang chờ và đơn đã xử lý.
                </p>
              </a>

            </div>
          </section>

          {/* GAMES */}
          <section className="px-5 pt-6">
            <div className="panel p-6">

              <h2 className="text-center text-2xl font-black neon">
                🎯 GAME ĐANG HỖ TRỢ
              </h2>

              <div className="mt-5 grid grid-cols-2 gap-3">

                <div className="rounded-xl border border-blue-400/30 bg-slate-950 p-4 text-center">
                  <div className="text-3xl">🔥</div>
                  <p className="mt-2 font-bold">
                    Free Fire
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Kim Cương
                  </p>
                </div>

                <div className="rounded-xl border border-red-400/30 bg-slate-950 p-4 text-center">
                  <div className="text-3xl">🧱</div>
                  <p className="mt-2 font-bold">
                    Roblox
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Robux
                  </p>
                </div>

                <div className="rounded-xl border border-cyan-400/30 bg-slate-950 p-4 text-center">
                  <div className="text-3xl">⚔️</div>
                  <p className="mt-2 font-bold">
                    Liên Quân Mobile
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Quân Huy
                  </p>
                </div>

                <div className="rounded-xl border border-purple-400/30 bg-slate-950 p-4 text-center">
                  <div className="text-3xl">⚡</div>
                  <p className="mt-2 font-bold">
                    Tốc Chiến
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Wild Cores
                  </p>
                </div>

              </div>
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section className="px-5 pt-6">
            <div className="panel p-6">

              <h2 className="text-center text-2xl font-black neon">
                🚀 MUA GAME NHƯ THẾ NÀO?
              </h2>

              <div className="mt-6 grid gap-4">

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-400 font-black text-slate-950">
                    1
                  </div>

                  <div>
                    <h3 className="font-bold">
                      Đăng ký tài khoản
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Tạo tài khoản VIPER SHOP để sử dụng ví
                      và quản lý giao dịch.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-400 font-black text-slate-950">
                    2
                  </div>

                  <div>
                    <h3 className="font-bold">
                      Nạp tiền vào ví
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Chuyển khoản hoặc gửi thẻ cào.
                      Tiền chỉ được cộng sau khi Admin xác nhận.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-400 font-black text-slate-950">
                    3
                  </div>

                  <div>
                    <h3 className="font-bold">
                      Chọn gói game
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Chọn game, chọn gói vật phẩm và nhập
                      thông tin tài khoản game.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-400 font-black text-slate-950">
                    4
                  </div>

                  <div>
                    <h3 className="font-bold">
                      Admin xử lý đơn
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Đơn được gửi vào hệ thống Admin để
                      kiểm tra và xử lý.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* FOOTER / SECRET ADMIN */}
          <footer className="px-5 pb-7 pt-8">

            <div className="text-center text-sm text-slate-500">
              © 2026 VIPER SHOP
            </div>

            <button
              type="button"
              onClick={handleAdminSecret}
              className="mx-auto mt-4 block rounded-lg px-4 py-2 text-xs text-slate-700 transition hover:text-slate-500"
              aria-label="VIPER SHOP"
            >
              VIPER SHOP • Hệ thống
            </button>

            {showAdmin && (
              <div className="panel mt-4 p-5">

                <h3 className="text-center text-xl font-black text-cyan-300">
                  🔐 KHU VỰC QUẢN TRỊ
                </h3>

                <p className="mt-2 text-center text-sm text-slate-400">
                  Nhập mật khẩu quản trị để tiếp tục.
                </p>

                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => {
                    setAdminPassword(e.target.value);
                    setAdminError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      loginAdmin();
                    }
                  }}
                  placeholder="Mật khẩu Admin"
                  className="input-dark mt-4"
                />

                {adminError && (
                  <p className="mt-2 text-sm text-red-400">
                    {adminError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={loginAdmin}
                  className="btn-neon mt-4 w-full px-5 py-3"
                >
                  XÁC NHẬN
                </button>

              </div>
            )}

          </footer>

        </div>
      </div>
    </main>
  );
}
