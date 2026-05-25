# Opln — Lead Scanner

ระบบหาลูกค้า SME สำหรับธุรกิจรับทำเว็บไซต์ — สแกนธุรกิจที่ **ขายดี (rating สูง + รีวิวเยอะ) แต่ยังไม่มีเว็บไซต์ และมีเบอร์ติดต่อ**

## Tech Stack

- **Next.js 14** (App Router) + TypeScript + Tailwind
- **Google Places API (New)** — Text Search
- **Supabase** — เก็บ lead + ติดตามสถานะ outreach

---

## Setup

### 1. ติดตั้ง dependencies

```bash
npm install
```

### 2. Google Places API

1. ไปที่ https://console.cloud.google.com → สร้าง project
2. เปิดใช้งาน **Places API (New)** ที่ APIs & Services → Library
3. สร้าง API Key ที่ Credentials
4. **ตั้ง billing alert ที่ ~$5** กันยอดเด้ง (ฟรี $200/เดือน)

### 3. Supabase

1. สมัครฟรีที่ https://supabase.com → สร้าง project
2. ไปที่ SQL Editor → รันไฟล์ `supabase/schema.sql`
3. คัดลอก Project URL + anon key จาก Project Settings → API

### 4. Environment variables

สร้างไฟล์ `.env.local`:

```
GOOGLE_PLACES_API_KEY=...
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

### 5. รัน

```bash
npm run dev
```

เปิด http://localhost:3000

---

## วิธีใช้งาน

1. **หน้าค้นหา** (`/`)
   - พิมพ์ keyword + พื้นที่ เช่น `คาเฟ่ ทองหล่อ`, `คลินิกทันตกรรม เชียงใหม่`
   - ปรับ rating ขั้นต่ำ + จำนวนรีวิว
   - กด "ค้นหา Lead"
   - ระบบจะ **กรองเฉพาะ**:
     - ไม่มีเว็บไซต์
     - มีเบอร์โทร
     - rating ≥ ที่ตั้งไว้
     - รีวิว ≥ ที่ตั้งไว้
   - กด "บันทึก" เพื่อเก็บเข้า Supabase

2. **หน้า Leads** (`/leads`)
   - ดูรายการที่บันทึก
   - เปลี่ยนสถานะ: ใหม่ → ติดต่อแล้ว → สนใจ → ปิดดีล / ไม่สนใจ

---

## ค่าใช้จ่ายโดยประมาณ

- **Google Places API (New) — Text Search**: $35/1,000 calls (รวม phone + website fields)
- **เครดิตฟรีจาก Google Cloud**: $200/เดือน → ค้นหาฟรีได้ **~5,700 ครั้ง/เดือน**
- 1 search → คืนสูงสุด 20 ร้าน → กรองเหลือ ~3-8 leads ที่เข้าเกณฑ์
- **Supabase / Vercel hosting**: ฟรี tier เพียงพอ

---

## ถัดไป (Roadmap)

- [ ] Auth (กันคนอื่นเข้า dashboard)
- [ ] Auto-mockup landing page ของแต่ละ lead (ไอเดีย 2)
- [ ] เพิ่ม source: OSM Overpass (ฟรี)
- [ ] Export CSV
- [ ] Email/LINE template generator (AI)
