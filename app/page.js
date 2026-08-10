"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#123047_0%,#070b14_45%,#03050a_100%)]" />

        <div className="absolute left-[-120px] top-[120px] h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="absolute right-[-100px] top-[350px] h-[300px] w-[300px] rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <div className="mx-auto min-h-screen max-w-[520px] px-4 py-5">
        {/* HEADER */}
        <header className="rounded-3xl border border-cyan-400/70 bg-[#111827]/90 p-4 shadow-[0_0_30px_rgba(0,255,220,0.12)] backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="text-xl font-black tracking-wide text-cyan-300"
            >
              VIPER SHOP
            </Link>

            <Link
              href="/login"
              className="rounded-xl bg-cyan-400 px-4 py-2 font-bold text-black transition hover:bg-cyan-300"
            >
              Đăng nhập
            </Link>
          </div>

          <nav className="mt-5 grid grid-cols-2 gap-2 text-center text-sm font-bold">
            <Link
              href="/"
              className="rounded-xl border border-cyan-400/50 bg-cyan-400/10 px-3 py-3 text-cyan-300"
            >
              Trang chủ
            </Link>

            <Link
              href="/packages"
              className="rounded-xl border border-slate-700 bg-[#090e18] px-3 py-3 text-slate-200 transition hover:border-cyan-400"
            >
              🎮 Gói nạp
            </Link>

            <Link
              href="/wallet"
              className="rounded-xl border border-slate-700 bg-[#090e18] px-3 py-3 text-slate-200 transition hover:border-cyan-400"
            >
              💳 Nạp ví
            </Link>

            <Link
              href="/history"
              className="rounded-xl border border-slate-700 bg-[#090e18] px-3 py-3 text-slate-200 transition hover:border-cyan-400"
            >
              📜 Lịch sử
            </Link>
          </nav>
        </header>

        {/* HERO */}
        <section className="mt-6 rounded-3xl border border-cyan-400/50 bg-[#111827]/90 p-7 text-center shadow-[0_0_35px_rgba(0,255,220,0.10)]">
          <div className="mb-4 text-5xl">🎮</div>

          <h1 className="text-4xl font-black leading-tight text-cyan-300 drop-shadow-[0_0_12px_rgba(0,255,220,0.45)]">
            VIPER SHOP
          </h1>

          <p className="mt-3 text-lg font-bold text-white">
            SHOP NẠP GAME UY TÍN
          </p>

          <p className="mt-3 text-sm leading-6 text-slate-300">
            Nạp game nhanh chóng, quản lý số dư trong ví và theo dõi
            toàn bộ giao dịch ngay trên tài khoản của bạn.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3">
            <Link
              href="/register"
              className="rounded-2xl bg-cyan-400 px-4 py-4 font-black text-black shadow-[0_0_25px_rgba(0,255,220,0.25)] transition hover:scale-[1.02]"
            >
              ĐĂNG KÝ
            </Link>

            <Link
              href="/login"
              className="rounded-2xl border border-cyan-400 bg-[#09101c] px-4 py-4 font-black text-cyan-300 transition hover:bg-cyan-400/10"
            >
              ĐĂNG NHẬP
            </Link>
          </div>
        </section>

        {/* SERVICES */}
        <section className="mt-5 space-y-4">
          <Link
            href="/packages"
            className="block rounded-3xl border border-slate-700 bg-[#111827]/95 p-6 transition hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(0,255,220,0.12)]"
          >
            <div className="text-3xl">🎮</div>

            <h2 className="mt-3 text-2xl font-black text-cyan-300">
              Mua Gói Nạp Game
            </h2>

            <p className="mt-2 text-slate-300">
              Chọn game, chọn gói vật phẩm, nhập thông tin tài khoản
              và thanh toán bằng số dư ví.
            </p>
          </Link>

          <Link
            href="/wallet"
            className="block rounded-3xl border border-slate-700 bg-[#111827]/95 p-6 transition hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(0,255,220,0.12)]"
          >
            <div className="text-3xl">💳</div>

            <h2 className="mt-3 text-2xl font-black text-cyan-300">
              Nạp Tiền Vào Ví
            </h2>

            <p className="mt-2 text-slate-300">
              Nạp tiền bằng chuyển khoản ngân hàng hoặc gửi thẻ cào.
              Tiền chỉ được cộng sau khi admin xác nhận.
            </p>
          </Link>

          <Link
            href="/history"
            className="block rounded-3xl border border-slate-700 bg-[#111827]/95 p-6 transition hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(0,255,220,0.12)]"
          >
            <div className="text-3xl">📜</div>

            <h2 className="mt-3 text-2xl font-black text-cyan-300">
              Lịch Sử Giao Dịch
            </h2>

            <p className="mt-2 text-slate-300">
              Theo dõi các đơn nạp ví, nạp thẻ và mua gói game.
            </p>
          </Link>
        </section>

        {/* GAMES */}
        <section className="mt-5 rounded-3xl border border-slate-700 bg-[#111827]/95 p-6">
          <h2 className="text-center text-2xl font-black text-cyan-300">
            🎯 GAME HỖ TRỢ
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-slate-700 bg-[#080d17] p-4 text-center">
              <div className="text-3xl">🔥</div>
              <p className="mt-2 font-bold">Free Fire</p>
              <p className="text-xs text-slate-400">Kim cương</p>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#080d17] p-4 text-center">
              <div className="text-3xl">🧱</div>
              <p className="mt-2 font-bold">Roblox</p>
              <p className="text-xs text-slate-400">Robux</p>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#080d17] p-4 text-center">
              <div className="text-3xl">⚔️</div>
              <p className="mt-2 font-bold">Liên Quân</p>
              <p className="text-xs text-slate-400">Quân Huy</p>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-[#080d17] p-4 text-center">
              <div className="text-3xl">⚡</div>
              <p className="mt-2 font-bold">Tốc Chiến</p>
              <p className="text-xs text-slate-400">Wild Cores</p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-8 text-center text-sm text-slate-500">
          <p>© 2026 VIPER SHOP</p>
          <p className="mt-1">
            Hệ thống nạp game tự động xử lý đơn hàng
          </p>
        </footer>
      </div>
    </main>
  );
}
