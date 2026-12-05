export const cases = [
  {
    "title": "Monitoring qizil yondi",
    "prompt": "Monitoring yo‘lni katta harflarda yuboryapti. Xizmat faqat /nav/xizmat/holat yo‘lida javob beradi. Qaysi ifoda kerakli yo‘lni hosil qiladi?",
    "raw": "s = '/nav/xizmat/HOLAT'",
    "source": "HTTP tekshiruvi",
    "answers": [
      "s.lower()",
      "s.upper()",
      "s.strip()",
      "s.title()"
    ],
    "reason": "Bu xizmatda URL yo‘li harf registriga sezgir. lower() belgilangan manzil bilan aynan mos yo‘l hosil qiladi."
  },
  {
    "title": "Jurnaldagi status",
    "prompt": "Jurnal formati: vaqt, metod, yo‘l, status, baytlar. Ogohlantirish tizimiga aynan uch xonali statusni matn sifatida yuboring.",
    "raw": "s = '14:07:21 GET /hisobot 503 128'",
    "source": "Kirish jurnali",
    "answers": [
      "s.split()[3]",
      "s.split()[-1]",
      "s.split()[2]",
      "s[-3:]"
    ],
    "reason": "503 to‘rtinchi maydon, uning indeksi 3. Oxiridagi 128 — javob hajmi. 503 sababini aniqlash uchun ilova jurnalini ham ko‘rish kerak."
  },
  {
    "title": "So‘rov izini toping",
    "prompt": "Shu so‘rovni ilova jurnalidan qidirasiz. X-Request-ID sarlavhasidan faqat identifikator qiymatini oling.",
    "raw": "s = 'X-Request-ID:   gp-8c2f'",
    "source": "Javob sarlavhasi",
    "answers": [
      "s.split(\":\", 1)[1].strip()",
      "s.split(\":\")[0]",
      "s.strip()",
      "s[-4:]"
    ],
    "reason": "Birinchi ikki nuqta maydon nomi bilan qiymatni ajratadi. strip() qiymat chetidagi bo‘shliqlarni tozalaydi."
  },
  {
    "title": "Muhit tanlanmadi",
    "prompt": "Taqqoslash faqat 'prod' qiymatini qabul qiladi. Fayldagi qiymatning ikki chetida bo‘shliq va satr oxiri bor. Ikkalasini ham tozalang.",
    "raw": "s = '  prod \\r\\n'",
    "source": "Sozlama fayli",
    "answers": [
      "s.strip()",
      "s.lstrip()",
      "s.rstrip()",
      "s.lower()"
    ],
    "reason": "lstrip() chap chetni, rstrip() o‘ng chetni tozalaydi. Bu qiymatda ortiqcha belgilar ikkala chetda bor."
  },
  {
    "title": "Ikki yozuv qo‘shilib ketdi",
    "prompt": "Panelga ikkinchi yozuvning xizmat nomini yuboring. Yozuvlar yangi qator, ustunlar tabulyatsiya bilan ajratilgan.",
    "raw": "s = 'api\\t200\\nworker\\t503'",
    "source": "Jurnal eksporti",
    "answers": [
      "s.split(\"\\n\")[1].split(\"\\t\")[0]",
      "s.split(\"\\n\")[0].split(\"\\t\")[0]",
      "s.split(\"\\t\")[-1]",
      "s.split(\"\\n\")[-1]"
    ],
    "reason": "Avval ikkinchi yozuvni, keyin o‘sha yozuvning birinchi ustunini olamiz. worker xizmatining statusi 503."
  },
  {
    "title": "Qaysi yig‘ilma ishlayapti?",
    "prompt": "Reliz yorlig‘i rel-YYYYMMDD-build formatida yozilgan. Hisobotga faqat sakkiz xonali sanani oling.",
    "raw": "s = 'rel-20261204-b17'",
    "source": "Reliz yorlig‘i",
    "answers": [
      "s[4:12]",
      "s[4:11]",
      "s[:12]",
      "s[-8:]"
    ],
    "reason": "Boshlanish indeksi 4. Tugash indeksi 12 natijaga kirmaydi, shuning uchun sakkizta belgi olinadi."
  },
  {
    "title": "Eski yo‘nalish qoldi",
    "prompt": "Faqat birinchi /v1/ prefiksini /v2/ ga o‘tkazing. Arxiv ichidagi /v1/ o‘z holida qolishi kerak.",
    "raw": "s = '/v1/archive/v1/file'",
    "source": "Yo‘nalish sozlamasi",
    "answers": [
      "s.replace(\"/v1/\", \"/v2/\", 1)",
      "s.replace(\"/v1/\", \"/v2/\")",
      "s.replace(\"/v2/\", \"/v1/\")",
      "s[4:]"
    ],
    "reason": "replace() ning uchinchi argumenti necha marta almashtirishni belgilaydi. Busiz arxiv yo‘li ham o‘zgaradi."
  },
  {
    "title": "Navbatdagi ikki xizmat",
    "prompt": "Eski kuzatuvchi A va B xizmatlarining holatini navbatma-navbat yozadi. A birinchi keladi. B xizmatining to‘rtta belgisini ajrating.",
    "raw": "s = 'O1O0O1O0'",
    "source": "Holat namunasi",
    "answers": [
      "s[1::2]",
      "s[::2]",
      "s[1:4]",
      "s[::-1]"
    ],
    "reason": "B ning belgilari 1, 3, 5, 7-indekslarda. Boshlanish 1 va qadam 2 ularni ajratadi."
  },
  {
    "title": "Oxirgi hodisa birinchi",
    "prompt": "Har bir harf bitta hodisa. Yozuv eskidan yangiga saqlangan. Panel esa eng yangi hodisadan boshlab barcha kodlarni ko‘rsatishi kerak.",
    "raw": "s = 'ABCD'",
    "source": "Hodisalar lentasi",
    "answers": [
      "s[::-1]",
      "s[-1]",
      "s[::2]",
      "s[1:]"
    ],
    "reason": "Manfiy qadam belgilarni teskari tartibda o‘qiydi. Bu satrda har bir hodisa aynan bitta belgidan iborat."
  },
  {
    "title": "Ogohlantirish filtri",
    "prompt": "Qoidada daraja ERROR deb yozilgan. Kelgan darajani aynan shu shaklga keltiring.",
    "raw": "s = 'eRRoR'",
    "source": "Ilova jurnali",
    "answers": [
      "s.upper()",
      "s.capitalize()",
      "s.title()",
      "s.swapcase()"
    ],
    "reason": "upper() barcha harflarni kattalashtiradi. swapcase() esa har bir harfning joriy registrini almashtiradi."
  },
  {
    "title": "Xabar sarlavhasi",
    "prompt": "Ichki qoidaga ko‘ra sarlavhada faqat birinchi harf katta, qolganlari kichik bo‘lishi kerak.",
    "raw": "s = 'dIsK TO‘LA'",
    "source": "Navbatchi hisoboti",
    "answers": [
      "s.capitalize()",
      "s.title()",
      "s.lower()",
      "s.swapcase()"
    ],
    "reason": "capitalize() birinchi belgini katta, qolganlarini kichik qiladi. title() alohida so‘zlarning bosh harflarini ham o‘zgartiradi."
  },
  {
    "title": "Xabarda apostrof",
    "prompt": "Operatorga yuboriladigan matnni tanlang. Natijada O'zbekiston so‘zida bitta apostrof bo‘lishi kerak.",
    "raw": "s = 'Hudud: '",
    "source": "Xatolik matni",
    "answers": [
      "s + 'O\\'zbekiston'",
      "s + \"Ozbekiston\"",
      "s + \"O\\\\\\'zbekiston\"",
      "s + \"O zbekiston\""
    ],
    "reason": "Yakka qo‘shtirnoq ichida apostrofni yozish uchun uning oldiga teskari qiya chiziq qo‘yiladi. Natija matnida u chiziq qolmaydi."
  }
];
