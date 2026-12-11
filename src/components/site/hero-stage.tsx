import Image from "next/image";
import { CheckCircle2, GitBranch, Inbox, MessageCircle } from "lucide-react";
import { shots } from "@/content/media";
import { BrowserFrame } from "@/components/ui/browser-frame";

/**
 * Hero product composition: an analytics dashboard, a website preview, a CRM
 * window and a phone app, with small UI notifications. All interfaces are
 * Nexora design concepts (fictional data). Entrance uses CSS so it paints
 * before hydration; the floating loops are CSS too (paused for reduced motion).
 */
export function HeroStage() {
  return (
    <div className="relative mx-auto aspect-[1/0.9] w-full max-w-[640px] select-none" aria-hidden>
      {/* Decorative brand shapes */}
      <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(closest-side,rgba(39,188,208,0.22),rgba(234,247,252,0.6)_60%,transparent)]" />
      <svg className="animate-spin-slow absolute left-1/2 top-1/2 size-[92%] -translate-x-1/2 -translate-y-1/2 text-accent/15" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 5" />
      </svg>
      <svg className="absolute left-1/2 top-1/2 size-[68%] -translate-x-1/2 -translate-y-1/2 text-primary/20" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="0.8" />
      </svg>
      <span className="animate-float-slow absolute right-[4%] top-[3%] size-10 rotate-12 rounded-xl bg-gradient-to-br from-primary/70 to-accent/60 shadow-lg" />
      <span className="animate-float absolute bottom-[9%] left-[46%] size-4 rounded-full bg-primary/70 [animation-delay:-2s]" />
      <span className="absolute left-[2%] top-[56%] size-2.5 rounded-full bg-accent/50" />

      {/* Main dashboard */}
      <div className="rise-in absolute left-[2%] top-[12%] w-[84%]" style={{ animationDelay: "0.25s" }}>
        <div className="animate-float-slow">
          <BrowserFrame url="app.yourbusiness.in/dashboard">
            <Image src={shots.dashboard.src} alt="" width={shots.dashboard.w} height={shots.dashboard.h} priority sizes="(min-width: 1024px) 540px, 86vw" className="h-auto w-full" />
          </BrowserFrame>
        </div>
      </div>

      {/* Website preview */}
      <div className="rise-in absolute right-0 top-0 w-[42%]" style={{ animationDelay: "0.45s" }}>
        <div className="animate-float [animation-delay:-3s]">
          <BrowserFrame url="yourbusiness.in" compact>
            <Image src={shots.website.src} alt="" width={shots.website.w} height={shots.website.h} sizes="270px" className="h-auto w-full" />
          </BrowserFrame>
        </div>
      </div>

      {/* CRM window */}
      <div className="rise-in absolute bottom-[4%] left-0 w-[50%]" style={{ animationDelay: "0.6s" }}>
        <div className="animate-float-x [animation-delay:-1s]">
          <BrowserFrame url="crm.yourbusiness.in" compact>
            <Image src={shots.crm.src} alt="" width={shots.crm.w} height={shots.crm.h} sizes="320px" className="h-auto w-full" />
          </BrowserFrame>
        </div>
      </div>

      {/* Phone */}
      <div className="rise-in absolute bottom-0 right-[3%] w-[24%]" style={{ animationDelay: "0.75s" }}>
        <div className="animate-float [animation-delay:-4s]">
          <div className="overflow-hidden rounded-[1.4rem] border-[5px] border-navy bg-navy shadow-[0_30px_60px_-24px_rgba(16,45,70,0.55)] sm:rounded-[1.8rem] sm:border-[6px]">
            <Image src={shots.mobile.src} alt="" width={shots.mobile.w} height={shots.mobile.h} sizes="160px" className="block h-auto w-full rounded-[1rem] sm:rounded-[1.35rem]" />
          </div>
        </div>
      </div>

      {/* Notification cards (illustrative UI, no business figures) */}
      <div className="rise-in absolute left-[-2%] top-[4%] hidden sm:block" style={{ animationDelay: "0.95s" }}>
        <div className="glass animate-float flex items-center gap-3 rounded-2xl px-3.5 py-3 [animation-delay:-5s]">
          <span className="icon-tile size-9 rounded-xl">
            <Inbox className="size-4" />
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold text-ink">New inquiry received</span>
            <span className="block text-[11px] text-muted">From your website form</span>
          </span>
        </div>
      </div>

      <div className="rise-in absolute right-[-3%] top-[40%] hidden sm:block" style={{ animationDelay: "1.1s" }}>
        <div className="glass animate-float-x flex items-center gap-2.5 rounded-2xl px-3.5 py-3 [animation-delay:-2s]">
          <CheckCircle2 className="size-5 text-emerald-500" />
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold text-ink">Deployed to production</span>
            <span className="flex items-center gap-1 text-[11px] text-muted">
              <GitBranch className="size-3" /> main · all checks passed
            </span>
          </span>
        </div>
      </div>

      <div className="rise-in absolute bottom-[30%] left-[36%] hidden md:block" style={{ animationDelay: "1.25s" }}>
        <div className="glass animate-float flex items-center gap-2 rounded-full py-2 pl-2 pr-4 [animation-delay:-6s]">
          <span className="grid size-7 place-items-center rounded-full bg-[#25D366] text-white">
            <MessageCircle className="size-3.5" />
          </span>
          <span className="text-[12px] font-semibold text-ink">WhatsApp lead synced to CRM</span>
        </div>
      </div>
    </div>
  );
}
