import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { toast } from "sonner";
import { AppFrame, LogoMark, PrimaryButton } from "@/components/aletha/ui";
import { IMG, roleFromEmail } from "@/components/aletha/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Masuk — ALETHA PRO CLEAN" },
      { name: "description", content: "Masuk ke ALETHA PRO CLEAN untuk memesan jasa cleaning profesional." },
      { property: "og:title", content: "Masuk — ALETHA PRO CLEAN" },
      { property: "og:description", content: "Solusi Kebersihan, Hidup Lebih Nyaman." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !pw) { toast.error("Masukkan email dan kata sandi"); return; }
    const role = roleFromEmail(email);
    nav({ to: role === "admin" ? "/admin" : role === "petugas" ? "/petugas" : "/pelanggan" });
  };

  return (
    <AppFrame>
      <div className="relative bg-gradient-soft px-6 pt-10 text-center">
        <LogoMark className="mx-auto h-24 w-28" />
        <h1 className="mt-1 text-[34px] font-extrabold leading-none tracking-tight text-foreground">ALETHA<br />PRO CLEAN</h1>
        <p className="mt-2 text-sm font-semibold text-primary">Solusi Kebersihan, Hidup Lebih Nyaman</p>
        <div className="relative mt-4 h-56 overflow-hidden rounded-t-3xl">
          <img src={IMG.cleaner} alt="Petugas cleaning service tersenyum" className="h-full w-full object-cover object-top" fetchPriority="high" />
        </div>
      </div>
      <form onSubmit={submit} className="-mt-4 relative flex flex-1 flex-col gap-3 rounded-t-3xl bg-card px-6 pt-6 pb-8 shadow-soft">
        <label className="flex h-12 items-center gap-3 rounded-xl border bg-card px-4 focus-within:border-primary">
          <Mail className="size-5 text-primary" />
          <input type="email" aria-label="Email" placeholder="Email Anda" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1 bg-transparent text-sm outline-hidden" />
        </label>
        <label className="flex h-12 items-center gap-3 rounded-xl border bg-card px-4 focus-within:border-primary">
          <LockKeyhole className="size-5 text-primary" />
          <input type={show ? "text" : "password"} aria-label="Kata Sandi" placeholder="Kata Sandi" value={pw} onChange={(e) => setPw(e.target.value)} className="flex-1 bg-transparent text-sm outline-hidden" />
          <button type="button" aria-label="Tampilkan sandi" onClick={() => setShow(!show)} className="text-muted-foreground">{show ? <Eye className="size-5" /> : <EyeOff className="size-5" />}</button>
        </label>
        <PrimaryButton type="submit" className="mt-1">Masuk <ArrowRight className="size-5" /></PrimaryButton>
        <button type="button" onClick={() => toast("Tautan reset kata sandi telah dikirim ke email Anda")} className="self-end text-xs font-semibold text-primary underline underline-offset-4">Lupa Password?</button>
        <p className="mt-2 text-center text-xs">Belum punya akun? <Link to="/daftar" className="font-semibold text-primary underline underline-offset-4">Daftar Akun Baru</Link></p>
      </form>
    </AppFrame>
  );
}
