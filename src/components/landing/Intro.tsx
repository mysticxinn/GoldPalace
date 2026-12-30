import logo from "@/assets/logo-gp.png.asset.json";

/** Opening curtain; animated in CSS so it lifts even before scripts load. */
export function Intro() {
  return (
    <div aria-hidden className="intro-curtain fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      <img src={logo.url} alt="" width={128} height={128} className="intro-logo size-28 rounded-full sm:size-32" />
      <span className="intro-line mt-8 block h-px w-40 bg-(image:--gradient-gold)" />
    </div>
  );
}
