import Link from "next/link";
import { LineButton } from "@/components/contact/ContactButtons";
import { buttonClass } from "@/components/ui/button";

/** 404 content without the site chrome. app/not-found.tsx wraps it; app/(site)/not-found.tsx does not (UNL#73). */
export function NotFoundBody() {
  return (
    <div className="container-page max-w-xl py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-3xl font-bold">ไม่พบหน้าที่คุณต้องการ</h1>
      <p className="mt-3 text-navy-500">ลิงก์อาจเปลี่ยนไปแล้ว เริ่มจากหน้าแรกหรือคุยกับที่ปรึกษาทาง LINE ได้</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonClass("primary", "md")}>
          กลับหน้าแรก
        </Link>
        <LineButton placement="not_found" />
      </div>
      <p className="mt-6 text-[15px]">
        <Link href="/lab" className="inline-flex min-h-11 items-center font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800">
          อ่านบทความใน Lab
        </Link>
      </p>
    </div>
  );
}
