"use client";

import { useRef, useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { getSpringAttribution } from "@/lib/attribution";
import { trackSpringLead } from "@/components/SpringPixel";

const initial = {name:"",email:"",phone:"",brideName:"",groomName:"",preferredDate:"",guestCount:"",heardAbout:"",offer:"",message:"",website:""};
const fieldStyle = "w-full border border-bark/20 bg-cream text-bark px-3.5 py-3 text-base focus:outline-none focus:border-gold-dark focus:ring-1 focus:ring-gold-dark rounded-sm";
const labelStyle = "block text-xs uppercase tracking-wider font-bold text-bark mb-2";

export default function SpringInquiry({ pixelId }: { pixelId: string }) {
  const [data,setData] = useState(initial);
  const [status,setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [error,setError] = useState("");
  const [startedAt] = useState(() => Date.now());
  const sending = useRef(false);
  const update = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>) => {
    setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setStatus("loading"); setError("");
    const { offer,message,...fields } = data;
    // The existing endpoint already handles validation, honeypots, spam, CRM, email and SMS.
    const details = ["Spring 2027 wedding offer / private tour inquiry", offer ? "Offer preference: " + offer : "", message.trim()].filter(Boolean).join("\n\n");
    try {
      const res = await fetch("/api/inquiry",{
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...fields, eventType:"wedding", companyName:"", message:details, attribution:getSpringAttribution() || {landing:window.location.pathname}, elapsedMs:Date.now()-startedAt})
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body.ok !== true) throw new Error(typeof body.error === "string" ? body.error : "We couldn't submit your inquiry. Please try again or email our team.");
      // A filtered bot response intentionally looks like a success to the bot.
      // Count only leads actually accepted by the venue email or CRM.
      try { trackSpringLead(pixelId, body.filtered !== true && (body.email === true || body.ghl === true)); } catch { /* Analytics must not make a delivered inquiry appear to fail. */ }
      setStatus("success");
    } catch(e) {
      setError(e instanceof Error ? e.message : "Please try again or email our team.");
      setStatus("error");
    } finally { sending.current = false; }
  }
  if (status === "success") return <div role="status" className="p-9 text-center bg-cream border border-gold/25 self-start"><CheckCircle2 className="mx-auto w-12 h-12 text-emerald-700" aria-hidden /><h3 className="font-serif text-4xl mt-4 text-bark">Inquiry received!</h3><p className="mt-4 text-bark leading-relaxed">Thank you for reaching out. Our events team will be in touch to discuss your date, offer and private tour.</p><p className="text-sm mt-4">For questions, email <a className="underline" href="mailto:info@thegroveatdefoorfarm.com">info@thegroveatdefoorfarm.com</a>.</p></div>;
  const input = (name: keyof typeof initial, label:string, type="text", placeholder="", required=true) => <div><label className={labelStyle} htmlFor={"spring-"+name}>{label}{required ? " *":""}</label><input id={"spring-"+name} name={name} type={type} placeholder={placeholder} required={required} value={data[name]} onChange={update} className={fieldStyle} {...(type==="number"?{min:1,max:200}:{})} /></div>;
  return <form onSubmit={submit} className="border border-gold/30 shadow-sm p-5 sm:p-8 space-y-5 self-start">
    <div><h3 className="font-serif text-3xl text-bark">Request your private tour</h3><p className="mt-2 text-sm text-bark/85">We&apos;ll confirm available dates and your offer. No commitment required.</p></div>
    {status==="error" && <div role="alert" className="flex items-start gap-2 border border-red-200 p-3 bg-red-50 text-red-800 text-sm"><AlertCircle className="w-5 h-5 shrink-0" aria-hidden />{error}</div>}
    <div aria-hidden="true" style={{position:"absolute",left:"-10000px",width:1,height:1,overflow:"hidden"}}><label htmlFor="spring-website">Website</label><input id="spring-website" name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={update}/></div>
    <div className="grid sm:grid-cols-2 gap-4">
      {input("name","Full name","text","Your name")}
      {input("phone","Phone","tel","(555) 555-5555")}
      {input("email","Email","email","you@example.com")}
      {input("preferredDate","Preferred date / season","text","e.g. April 2027")}
      {input("brideName","Bride's name")}
      {input("groomName","Groom's name")}
      {input("guestCount","Estimated guests","number","150")}
      <div><label className={labelStyle} htmlFor="spring-heard">How did you hear about us? *</label><select className={fieldStyle} id="spring-heard" name="heardAbout" value={data.heardAbout} onChange={update} required><option value="" disabled>Select an option</option><option value="social">Instagram / Facebook</option><option value="search">Google search</option><option value="referral">Friend / family referral</option><option value="vendor">Wedding vendor</option><option value="zola">Zola</option><option value="other">Other</option></select></div>
    </div>
    <fieldset><legend className={labelStyle}>Which spring offer interests you?</legend><div className="space-y-2">{["$400 credit toward a preferred vendor","4 hours of Friday rental time for decorating","I'd like to discuss both"].map(offer=><label key={offer} className="flex gap-3 items-center p-3 border border-bark/15 text-sm hover:bg-cream cursor-pointer"><input type="radio" name="offer" value={offer} checked={data.offer===offer} onChange={update} className="accent-[#795f3d]"/>{offer}</label>)}</div></fieldset>
    <div><label htmlFor="spring-message" className={labelStyle}>Tell us anything else (optional)</label><textarea className={fieldStyle} name="message" id="spring-message" rows={3} value={data.message} onChange={update} placeholder="Questions, dates, or ideas for your day..."/></div>
    <button type="submit" disabled={status==="loading"} className="min-h-14 w-full bg-[#795f3d] text-white hover:bg-[#604a30] font-bold uppercase tracking-[.12em] py-4 disabled:opacity-60">{status==="loading"?"Sending your inquiry…":"Check dates & request a tour"}</button>
    <p className="text-xs text-center text-bark/80">Your information is used to respond to your inquiry. No booking is made by submitting this form.</p>
  </form>;
}
