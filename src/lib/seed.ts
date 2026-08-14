import prisma from './prisma';
import { hashPassword } from './auth';

export async function seedDatabase() {
  console.log('--- Starting AvicyLab Database Seeding ---');

  // 1. Seed Users
  const passwordHash = await hashPassword('REDACTED');

  const admin = await prisma.user.upsert({
    where: { email: 'admin@avicylab.com' },
    update: {},
    create: {
      name: 'Dr. Hendra Wijaya, M.Kom (Admin)',
      email: 'admin@avicylab.com',
      password: passwordHash,
      role: 'ADMIN',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
  });

  const teacher = await prisma.user.upsert({
    where: { email: 'guru@avicylab.com' },
    update: {},
    create: {
      name: 'Novia Rahmawati, S.Pd., M.Si (Guru Kimia)',
      email: 'guru@avicylab.com',
      password: passwordHash,
      role: 'TEACHER',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    },
  });

  const student1 = await prisma.user.upsert({
    where: { email: 'siswa@avicylab.com' },
    update: {},
    create: {
      name: 'Muhammad Vicky Firnansyah',
      email: 'siswa@avicylab.com',
      password: passwordHash,
      role: 'STUDENT',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    },
  });

  const student2 = await prisma.user.upsert({
    where: { email: 'anisa@avicylab.com' },
    update: {},
    create: {
      name: 'Anisa Putri Lestari',
      email: 'anisa@avicylab.com',
      password: passwordHash,
      role: 'STUDENT',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    },
  });

  const student3 = await prisma.user.upsert({
    where: { email: 'dimas@avicylab.com' },
    update: {},
    create: {
      name: 'Dimas Arya Pratama',
      email: 'dimas@avicylab.com',
      password: passwordHash,
      role: 'STUDENT',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    },
  });

  // 2. Seed Kelas
  const classroom = await prisma.classRoom.upsert({
    where: { code: 'KIMIA11-MIPA1' },
    update: {},
    create: {
      name: 'Kelas XI MIPA 1 - Kimia Asam Basa',
      code: 'KIMIA11-MIPA1',
      teacherId: teacher.id,
    },
  });

  // Enroll Students
  for (const std of [student1, student2, student3]) {
    await prisma.enrollment.upsert({
      where: {
        studentId_classId: {
          studentId: std.id,
          classId: classroom.id,
        },
      },
      update: {},
      create: {
        studentId: std.id,
        classId: classroom.id,
      },
    });
  }

  // 3. Seed Modul Pembelajaran Asam Basa Lengkap
  const m1 = await prisma.module.upsert({
    where: { slug: 'pendahuluan-asam-basa' },
    update: {},
    create: {
      title: 'Pendahuluan & Karakteristik Larutan Asam-Basa',
      slug: 'pendahuluan-asam-basa',
      category: 'Pendahuluan',
      summary: 'Mengenal sifat dasar asam dan basa dalam kehidupan sehari-hari, rasa, tekstur, sifat korosif, kaustik, dan bahaya bahan kimia.',
      order: 1,
      isPublished: true,
      videoUrl: 'https://www.youtube.com/embed/jZ_y8Y5iR4g',
      phetUrl: 'https://phet.colorado.edu/sims/html/ph-scale-basics/latest/ph-scale-basics_all.html',
      content: `
### Pengantar Asam dan Basa

Dalam kehidupan sehari-hari, kita sering menjumpai senyawa asam dan basa tanpa kita sadari. Contoh bahan yang mengandung asam adalah **jeruk nipis** (asam sitrat), **cuka dapur** (asam asetat, $CH_3COOH$), dan **asam lambung** (asam klorida, $HCl$). Sedangkan bahan yang mengandung basa antara lain **sabun mandi** (mengandung $NaOH$ atau $KOH$), **detergen**, **pasta gigi**, dan **obat maag** (antasida mengandung $Mg(OH)_2$ atau $Al(OH)_3$).

---

### Ciri-Ciri Larutan Asam:
1. **Rasa Masam:** Memiliki rasa asam khas (PERINGATAN: Jangan pernah mencicipi bahan kimia di laboratorium!).
2. **Sifat Korosif:** Mampu merusak logam, marmer, dan jaringan kulit jika berkonsentrasi tinggi.
3. **Mengubah Warna Indikator:** Mengubah kertas lakmus biru menjadi **merah**.
4. **Menghasilkan Ion Hidrogen ($H^+$):** Ketika dilarutkan dalam air.
5. **Nilai pH < 7.**

---

### Ciri-Ciri Larutan Basa:
1. **Rasa Pahit & Terasa Licin (Kaustik):** Terasa licin seperti sabun di kulit.
2. **Sifat Kaustik:** Dapat merusak jaringan organik atau kulit.
3. **Mengubah Warna Indikator:** Mengubah kertas lakmus merah menjadi **biru**.
4. **Menghasilkan Ion Hidroksida ($OH^-$):** Ketika dilarutkan dalam air.
5. **Nilai pH > 7.**

---

### Derajat Ionisasi & Kekuatan Asam Basa
Asam dan basa dibagi menjadi **kuat** dan **lemah** berdasarkan kemampuan ionisasinya dalam air ($\alpha$):
* **Asam Kuat ($\alpha \approx 1$):** Terionisasi sempurna dalam air. Contoh: $HCl, H_2SO_4, HNO_3, HBr, HI, HClO_4$.
* **Asam Lemah ($\alpha < 1$):** Terionisasi sebagian. Contoh: $CH_3COOH, HF, H_2CO_3, HCN$.
* **Basa Kuat:** Terionisasi sempurna. Contoh: $NaOH, KOH, Ba(OH)_2, Ca(OH)_2$.
* **Basa Lemah:** Terionisasi sebagian. Contoh: $NH_3$ (atau $NH_4OH$), $Al(OH)_3$.
      `,
    },
  });

  const m2 = await prisma.module.upsert({
    where: { slug: 'teori-asam-basa' },
    update: {},
    create: {
      title: 'Perkembangan Teori Asam-Basa: Arrhenius, Brønsted-Lowry, & Lewis',
      slug: 'teori-asam-basa',
      category: 'Teori Asam Basa',
      summary: 'Membedah tiga konsep utama asam basa: Pelepasan ion oleh Arrhenius, Transfer proton oleh Brønsted-Lowry, serta Pasangan elektron bebas oleh Lewis.',
      order: 2,
      isPublished: true,
      videoUrl: 'https://www.youtube.com/embed/ANi709MYnWg',
      content: `
### 1. Teori Asam Basa Arrhenius (1884)
Svante Arrhenius mengemukakan teori berdasarkan ionisasi dalam medium air ($H_2O$):
* **Asam:** Zat yang menghasilkan ion hidrogen ($H^+$ atau $H_3O^+$) dalam air.
  $$\\text{HCl}_{(aq)} \\rightarrow \\text{H}^+_{(aq)} + \\text{Cl}^-_{(aq)}$$
* **Basa:** Zat yang menghasilkan ion hidroksida ($OH^-$) dalam air.
  $$\\text{NaOH}_{(aq)} \\rightarrow \\text{Na}^+_{(aq)} + \\text{OH}^-_{(aq)}$$
* **Kelemahan Teori Arrhenius:** Hanya berlaku untuk reaksi di dalam pelarut air ($H_2O$). Reaksi gas seperti $NH_3(g) + HCl(g) \\rightarrow NH_4Cl(s)$ tidak dapat dijelaskan.

---

### 2. Teori Asam Basa Brønsted–Lowry (1923)
Johannes N. Brønsted dan Thomas M. Lowry memperluas konsep asam-basa berdasarkan **transfer proton ($H^+$)**:
* **Asam:** Donor proton ($H^+$).
* **Basa:** Akseptor proton ($H^+$).

#### Konsep Pasangan Asam-Basa Konjugasi:
Ketika suatu asam melepaskan proton, ia berubah menjadi **basa konjugasi**. Ketika suatu basa menerima proton, ia berubah menjadi **asam konjugasi**.
$$\\underbrace{\\text{NH}_3}_{\\text{Basa}} + \\underbrace{\\text{H}_2\\text{O}}_{\\text{Asam}} \\rightleftharpoons \\underbrace{\\text{NH}_4^+}_{\\text{Asam Konjugasi}} + \\underbrace{\\text{OH}^-}_{\\text{Basa Konjugasi}}$$

---

### 3. Teori Asam Basa Lewis (1923)
Gilbert N. Lewis merumuskan teori paling komprehensif berdasarkan **pasangan elektron bebas (PEB)**:
* **Asam Lewis:** Akseptor (penerima) pasangan elektron bebas. Memiliki orbital kosong. Contoh: $BF_3, AlCl_3, H^+, Fe^{3+}$.
* **Basa Lewis:** Donor (pemberi) pasangan elektron bebas. Memiliki PEB. Contoh: $NH_3, H_2O, OH^-, F^-$.

Reaksi pembentukan ikatan kovalen koordinasi:
$$\\text{BF}_3 + :\\text{NH}_3 \\rightarrow \\text{F}_3\\text{B}\\leftarrow\\text{NH}_3$$
      `,
    },
  });

  const m3 = await prisma.module.upsert({
    where: { slug: 'indikator-dan-ph' },
    update: {},
    create: {
      title: 'Indikator & Derajat Keasaman (Perhitungan Nilai pH)',
      slug: 'indikator-dan-ph',
      category: 'Indikator & pH',
      summary: 'Menghitung konsentrasi ion H+, OH-, derajat keasaman pH, pOH, serta penggunaan trayek pH indikator asam-basa.',
      order: 3,
      isPublished: true,
      videoUrl: 'https://www.youtube.com/embed/ckbsHM2igT0',
      phetUrl: 'https://phet.colorado.edu/sims/html/ph-scale/latest/ph-scale_all.html',
      content: `
### Konsep Derajat Keasaman ($pH$)
Konsep pH pertama kali diperkenalkan oleh kimiawan Denmark **S.P.L. Sørensen** pada tahun 1909:
$$pH = -\\log [H^+]$$
$$pOH = -\\log [OH^-]$$
$$pH + pOH = pKw = 14 \\quad (\\text{pada suhu } 25^\\circ\\text{C})$$

---

### Rumus Perhitungan pH:

#### 1. Asam Kuat:
$$[H^+] = a \\times M_a$$
*(di mana $a$ = valensi asam / jumlah ion $H^+$, $M_a$ = molaritas asam)*

#### 2. Basa Kuat:
$$[OH^-] = b \\times M_b$$
$$pOH = -\\log [OH^-] \\implies pH = 14 - pOH$$

#### 3. Asam Lemah:
$$[H^+] = \\sqrt{K_a \\times M_a} \\quad \\text{atau} \\quad [H^+] = \\alpha \\times M_a$$

#### 4. Basa Lemah:
$$[OH^-] = \\sqrt{K_b \\times M_b} \\quad \\text{atau} \\quad [OH^-] = \\alpha \\times M_b$$

---

### Trayek Perubahan Warna Indikator Asam Basa
| Nama Indikator | Trayek pH | Perubahan Warna |
|---|---|---|
| **Metil Merah (MM)** | 4.4 – 6.2 | Merah $\\rightarrow$ Kuning |
| **Metil Jingga (MO)** | 3.1 – 4.4 | Merah $\\rightarrow$ Kuning |
| **Bromtimol Biru (BTB)** | 6.0 – 7.6 | Kuning $\\rightarrow$ Biru |
| **Fenolftalein (PP)** | 8.3 – 10.0 | Tak Berwarna $\\rightarrow$ Merah Muda |
| **Lakmus Merah / Biru** | 4.5 – 8.3 | Merah $\\leftrightarrow$ Biru |
      `,
    },
  });

  const m4 = await prisma.module.upsert({
    where: { slug: 'titrasi-asam-basa' },
    update: {},
    create: {
      title: 'Titrasi Asam Basa: Analisis Kuantitatif Netralisasi',
      slug: 'titrasi-asam-basa',
      category: 'Titrasi Asam Basa',
      summary: 'Prinsip titrasi netralisasi, kurva titrasi asam kuat-basa kuat, penentuan titik ekuivalen vs titik akhir, dan perhitungan kadar zat analit.',
      order: 4,
      isPublished: true,
      videoUrl: 'https://www.youtube.com/embed/8UiuE7Xx5l8',
      phetUrl: 'https://phet.colorado.edu/sims/html/acid-base-solutions/latest/acid-base-solutions_all.html',
      content: `
### Prinsip Titrasi Asam-Basa
Titrasi adalah metode analisis volumetri kuantitatif untuk menentukan konsentrasi larutan asam atau basa yang belum diketahui dengan mereaksikannya secara bertetes-tetes dengan larutan standar yang telah diketahui konsentrasinya.

* **Titran (Larutan Standar):** Larutan yang berada di dalam buret dengan konsentrasi tepat.
* **Titrat (Larutan Analit):** Larutan yang berada di dalam labu Erlenmeyer yang diuji konsentrasinya.
* **Titik Ekuivalen:** Titik di mana jumlah mol ion $H^+$ tepat bereaksi habis dengan jumlah mol ion $OH^-$.
* **Titik Akhir Titrasi:** Titik di mana indikator berubah warna secara permanen.

---

### Rumus Stoikiometri Netralisasi:
$$\\text{mol } H^+ = \\text{mol } OH^-$$
$$V_a \\times M_a \\times n_a = V_b \\times M_b \\times n_b$$
* $V_a, V_b$ = Volume asam dan basa (mL / L)
* $M_a, M_b$ = Molaritas asam dan basa (M)
* $n_a, n_b$ = Valensi asam dan basa (jumlah ion $H^+$ / $OH^-$ per molekul)

---

### Contoh Soal Perhitungan Titrasi:
Sebanyak $25\\text{ mL}$ larutan $HCl$ dititrasi dengan larutan $NaOH\\ 0.1\\text{ M}$ menggunakan indikator fenolftalein (PP). Jika titik akhir titrasi tercapai saat volume $NaOH$ yang terpakai adalah $20\\text{ mL}$, berapa molaritas larutan $HCl$?

**Penyelesaian:**
$$V_a \\times M_a \\times n_a = V_b \\times M_b \\times n_b$$
$$25\\text{ mL} \\times M_{HCl} \\times 1 = 20\\text{ mL} \\times 0.1\\text{ M} \\times 1$$
$$25 \\times M_{HCl} = 2.0$$
$$M_{HCl} = \\frac{2.0}{25} = 0.08\\text{ M}$$
      `,
    },
  });

  // 4. Seed Quizzes & Questions
  const q1 = await prisma.quiz.upsert({
    where: { id: 'quiz-modul-1' },
    update: {},
    create: {
      id: 'quiz-modul-1',
      moduleId: m1.id,
      title: 'Kuis Evaluasi 1: Sifat & Karakteristik Asam Basa',
      description: 'Uji pemahaman dasar mengenai sifat larutan asam dan basa dalam kehidupan sehari-hari.',
      durationMinutes: 10,
      passingScore: 75,
    },
  });

  // Questions for Quiz 1
  await prisma.question.deleteMany({ where: { quizId: q1.id } });
  await prisma.question.createMany({
    data: [
      {
        quizId: q1.id,
        questionText: 'Bahan dapur berikut yang bersifat asam dan mengandung senyawa asam asetat adalah...',
        optionA: 'Air sabun mandi',
        optionB: 'Cuka dapur',
        optionC: 'Detergen pakaian',
        optionD: 'Kapur sirih',
        correctAnswer: 'B',
        explanation: 'Cuka dapur mengandung asam asetat (CH3COOH) dengan kadar sekitar 4-5% yang bersifat asam.',
      },
      {
        quizId: q1.id,
        questionText: 'Jika suatu larutan diuji dengan kertas lakmus merah dan lakmus tetap berwarna merah, sedangkan pada lakmus biru berubah menjadi merah, maka larutan tersebut bersifat...',
        optionA: 'Basa',
        optionB: 'Netral',
        optionC: 'Asam',
        optionD: 'Garam',
        correctAnswer: 'C',
        explanation: 'Larutan asam memiliki sifat memerahkan kertas lakmus biru dan mempertahankan warna merah lakmus merah.',
      },
      {
        quizId: q1.id,
        questionText: 'Di antara senyawa berikut, yang merupakan contoh asam kuat bervalensi dua adalah...',
        optionA: 'HCl',
        optionB: 'CH3COOH',
        optionC: 'H2SO4',
        optionD: 'H3PO4',
        correctAnswer: 'C',
        explanation: 'H2SO4 (Asam Sulfat) adalah asam kuat yang melepaskan 2 ion H+ saat terionisasi sempurna (valensi dua).',
      },
    ],
  });

  const q2 = await prisma.quiz.upsert({
    where: { id: 'quiz-modul-2' },
    update: {},
    create: {
      id: 'quiz-modul-2',
      moduleId: m2.id,
      title: 'Kuis Evaluasi 2: Teori Asam Basa & Pasangan Konjugasi',
      description: 'Uji kemampuan menentukan donor proton, akseptor elektron, dan pasangan asam-basa konjugasi.',
      durationMinutes: 15,
      passingScore: 75,
    },
  });

  await prisma.question.deleteMany({ where: { quizId: q2.id } });
  await prisma.question.createMany({
    data: [
      {
        quizId: q2.id,
        questionText: 'Menurut teori Brønsted-Lowry, pada reaksi: NH3 + H2O ⇌ NH4+ + OH-, zat yang bertindak sebagai basa konjugasi adalah...',
        optionA: 'NH3',
        optionB: 'H2O',
        optionC: 'NH4+',
        optionD: 'OH-',
        correctAnswer: 'D',
        explanation: 'H2O bertindak sebagai asam (donor proton) dan setelah melepas H+ berubah menjadi OH- (basa konjugasi).',
      },
      {
        quizId: q2.id,
        questionText: 'Senyawa BF3 dapat bereaksi dengan NH3 membentuk ikatan kovalen koordinasi. Menurut Lewis, BF3 berperan sebagai...',
        optionA: 'Asam Lewis karena menerima pasangan elektron',
        optionB: 'Basa Lewis karena mendonorkan elektron',
        optionC: 'Asam Arrhenius karena mengandung hidrogen',
        optionD: 'Basa Bronsted-Lowry karena menerima proton',
        correctAnswer: 'A',
        explanation: 'BF3 memiliki orbital kosong pada atom B, sehingga bertindak sebagai akseptor pasangan elektron (Asam Lewis).',
      },
      {
        quizId: q2.id,
        questionText: 'Teori Arrhenius memiliki kelemahan utama yaitu...',
        optionA: 'Tidak bisa menghitung pH larutan',
        optionB: 'Hanya berlaku untuk pelarut air (aqueous)',
        optionC: 'Tidak bisa menjelaskan asam kuat',
        optionD: 'Hanya berlaku untuk zat organik',
        correctAnswer: 'B',
        explanation: 'Teori Arrhenius terbatas pada reaksi yang terjadi dalam media pelarut air saja.',
      },
    ],
  });

  const q3 = await prisma.quiz.upsert({
    where: { id: 'quiz-modul-3' },
    update: {},
    create: {
      id: 'quiz-modul-3',
      moduleId: m3.id,
      title: 'Kuis Evaluasi 3: Perhitungan pH & Trayek Indikator',
      description: 'Latihan perhitungan nilai pH asam kuat, basa kuat, asam lemah, dan interpretasi trayek warna indikator.',
      durationMinutes: 15,
      passingScore: 75,
    },
  });

  await prisma.question.deleteMany({ where: { quizId: q3.id } });
  await prisma.question.createMany({
    data: [
      {
        quizId: q3.id,
        questionText: 'Berapakah nilai pH dari larutan HCl dengan konsentrasi 0.001 M?',
        optionA: '1',
        optionB: '2',
        optionC: '3',
        optionD: '11',
        correctAnswer: 'C',
        explanation: '[H+] = 0.001 M = 10^-3 M. Maka pH = -log(10^-3) = 3.',
      },
      {
        quizId: q3.id,
        questionText: 'Larutan Ba(OH)2 memiliki konsentrasi 0.005 M. Berapakah nilai pH larutan tersebut?',
        optionA: '12',
        optionB: '13',
        optionC: '11.7',
        optionD: '2',
        correctAnswer: 'A',
        explanation: 'Ba(OH)2 adalah basa kuat bervalensi 2. [OH-] = 2 x 0.005 = 0.01 = 10^-2 M. pOH = 2. pH = 14 - 2 = 12.',
      },
      {
        quizId: q3.id,
        questionText: 'Suatu larutan saat ditetesi indikator fenolftalein (PP) berwarna merah muda terang. Perkiraan nilai pH larutan adalah...',
        optionA: 'pH < 7',
        optionB: 'pH = 7',
        optionC: 'pH > 8.3',
        optionD: 'pH < 4.4',
        correctAnswer: 'C',
        explanation: 'Trayek fenolftalein (PP) adalah 8.3 - 10.0 (tak berwarna -> merah muda). Warna merah muda menunjukkan pH > 8.3 (basa).',
      },
    ],
  });

  const q4 = await prisma.quiz.upsert({
    where: { id: 'quiz-modul-4' },
    update: {},
    create: {
      id: 'quiz-modul-4',
      moduleId: m4.id,
      title: 'Kuis Evaluasi 4: Titrasi & Analisis Netralisasi',
      description: 'Latihan stoikiometri titrasi, penentuan konsentrasi analit, dan identifikasi titik ekuivalen.',
      durationMinutes: 15,
      passingScore: 75,
    },
  });

  await prisma.question.deleteMany({ where: { quizId: q4.id } });
  await prisma.question.createMany({
    data: [
      {
        quizId: q4.id,
        questionText: 'Sebanyak 20 mL larutan asam cuka (CH3COOH) dititrasi dengan NaOH 0.1 M. Titik akhir tercapai saat volume NaOH terpakai 15 mL. Konsentrasi asam cuka tersebut adalah...',
        optionA: '0.050 M',
        optionB: '0.075 M',
        optionC: '0.100 M',
        optionD: '0.150 M',
        correctAnswer: 'B',
        explanation: 'Va x Ma x na = Vb x Mb x nb => 20 x Ma x 1 = 15 x 0.1 x 1 => 20 Ma = 1.5 => Ma = 1.5/20 = 0.075 M.',
      },
      {
        quizId: q4.id,
        questionText: 'Keadaan saat jumlah mol ion H+ tepat habis bereaksi dengan jumlah mol ion OH- disebut...',
        optionA: 'Titik Akhir Titrasi',
        optionB: 'Titik Ekuivalen',
        optionC: 'Titik Jenuh',
        optionD: 'Titik Didih',
        correctAnswer: 'B',
        explanation: 'Titik ekuivalen adalah kondisi stoikiometri teoritis saat mol asam setara dengan mol basa.',
      },
      {
        quizId: q4.id,
        questionText: 'Alat kaca laboratorium berbentuk tabung panjang bergraduasi dan dilengkapi kran yang digunakan untuk wadah larutan titran adalah...',
        optionA: 'Buret',
        optionB: 'Labu Erlenmeyer',
        optionC: 'Gelas Kimia',
        optionD: 'Pipet Volumetrik',
        correctAnswer: 'A',
        explanation: 'Buret adalah alat utama yang memegang titran untuk mengeluarkan cairan setetes demi setetes secara akurat.',
      },
    ],
  });

  // 5. Seed Demo Quiz Attempts for Students (so Gradebook has live data)
  await prisma.quizAttempt.deleteMany();
  await prisma.quizAttempt.createMany({
    data: [
      {
        studentId: student1.id,
        quizId: q1.id,
        score: 100,
        answersJson: JSON.stringify({ '0': 'B', '1': 'C', '2': 'C' }),
      },
      {
        studentId: student1.id,
        quizId: q2.id,
        score: 100,
        answersJson: JSON.stringify({ '0': 'D', '1': 'A', '2': 'B' }),
      },
      {
        studentId: student2.id,
        quizId: q1.id,
        score: 66.7,
        answersJson: JSON.stringify({ '0': 'B', '1': 'A', '2': 'C' }),
      },
      {
        studentId: student3.id,
        quizId: q1.id,
        score: 100,
        answersJson: JSON.stringify({ '0': 'B', '1': 'C', '2': 'C' }),
      },
    ],
  });

  // 6. Seed Articles (Published for Students & Drafts for Guru Curation)
  await prisma.article.upsert({
    where: { slug: 'penemuan-material-penyerap-emisi-asam' },
    update: {},
    create: {
      title: 'Inovasi Membran Nano untuk Netralisasi Polutan Asam di Kawasan Industri',
      slug: 'penemuan-material-penyerap-emisi-asam',
      summary: 'Para ilmuwan kimia material mengembangkan filter berbasis polimer berpori yang mampu menyerap dan menetralkan gas asam sulfur oksida (SOx) secara efisien.',
      content: `
Sebuah tim peneliti gabungan ilmuwan kimia lingkungan baru-baru ini mempublikasikan terobosan dalam penanganan polusi udara industri. Menggunakan prinsip reaksi asam-basa Lewis, para ilmuwan merancang membran berbasis polimer organik berpori mikro yang dilapisi gugus amina basa aktif.

Membran ini bertindak sebagai basa padat yang secara selektif menangkap molekul gas asam seperti belerang dioksida ($SO_2$) dan nitrogen oksida ($NO_x$) yang dilepaskan dari cerobong pabrik. Reaksi pengikatan menghasilkan garam stabil yang dapat didaur ulang menjadi bahan baku pupuk sintetis.

Hasil uji coba laboratorium menunjukkan efisiensi penyerapan mencapai 94.8% pada suhu operasional hingga 180°C. Inovasi ini membuka peluang baru dalam penerapan kimia hijau (*Green Chemistry*) untuk mengurangi dampak hujan asam di kawasan perkotaan dan hutan tropis.
      `,
      sourceName: 'Jurnal Edukasi Kimia Modern',
      sourceUrl: 'https://www.sciencedaily.com/news/matter_energy/chemistry/',
      status: 'PUBLISHED',
      curatedById: teacher.id,
      publishedAt: new Date(),
    },
  });

  await prisma.article.upsert({
    where: { slug: 'peran-larutan-penyangga-buffer-dalam-darah-manusia' },
    update: {},
    create: {
      title: 'Pentingnya Sistem Buffer Asam Karbonat dalam Menjaga Kestabilan pH Darah',
      slug: 'peran-larutan-penyangga-buffer-dalam-darah-manusia',
      summary: 'Darah manusia memiliki mekanisme pertahanan asam-basa luar biasa yang mempertahankan pH pada rentang sempit 7.35 hingga 7.45.',
      content: `
Kestabilan derajat keasaman ($pH$) dalam cairan tubuh adalah syarat mutlak kelangsungan hidup manusia. Jika pH darah turun di bawah 7.35, tubuh mengalami kondisi berbahaya yang disebut **asidosis**, sedangkan jika pH naik di atas 7.45, terjadi **alkalosis**.

Untuk mencegah lonjakan pH akibat metabolisme tubuh yang terus menghasilkan asam laktat dan karbondioksida, darah manusia dilengkapi sistem penyangga utama: **Buffer Asam Karbonat - Bikarbonat** ($H_2CO_3 / HCO_3^-$).

$$\\text{CO}_{2(g)} + \\text{H}_2\\text{O}_{(l)} \\rightleftharpoons \\text{H}_2\\text{CO}_{3(aq)} \\rightleftharpoons \\text{H}^+_{(aq)} + \\text{HCO}_3^-_{(aq)}$$

Ketika terjadi penambahan ion asam ($H^+$), ion bikarbonat ($HCO_3^-$) akan menangkapnya membentuk asam karbonat. Sebaliknya jika terjadi penambahan basa, asam karbonat akan terionisasi melepaskan proton untuk menetralkan kelebihan basa tersebut.
      `,
      sourceName: 'ScienceDaily Biochemistry',
      sourceUrl: 'https://www.sciencedaily.com',
      status: 'PUBLISHED',
      curatedById: teacher.id,
      publishedAt: new Date(),
    },
  });

  // Draft Articles waiting for Guru curation
  await prisma.article.upsert({
    where: { slug: 'draft-sintesis-katalis-asam-padat' },
    update: {},
    create: {
      title: '[AUTO-INGEST] Sintesis Katalis Asam Padat Berbasis Zeolit untuk Produksi Biodiesel',
      slug: 'draft-sintesis-katalis-asam-padat',
      summary: 'Artikel hasil penarikan otomatis sistem: Pemanfaatan zeolit alam yang diaktivasi asam sebagai katalis heterogen ramah lingkungan.',
      content: `
Artikel ini ditarik secara otomatis oleh sistem crawler AvicyLab dari jurnal kimia terindeks. Menjelaskan sintesis katalis asam padat yang dapat menggantikan asam sulfat cair dalam proses transesterifikasi minyak jelantah menjadi bahan bakar nabati (biodiesel). Guru dapat meninjau dan menekan tombol 'Terbitkan' untuk membagikan artikel ini ke siswa.
      `,
      sourceName: 'Portal Jurnal Sains & Terapan',
      sourceUrl: 'https://example.com/journal/zeolite-catalyst',
      status: 'DRAFT',
      publishedAt: null,
    },
  });

  await prisma.article.upsert({
    where: { slug: 'draft-indikator-alami-bunga-telang' },
    update: {},
    create: {
      title: '[AUTO-INGEST] Potensi Ekstrak Antosianin Bunga Telang Sebagai Indikator Asam Basa Ramah Lingkungan',
      slug: 'draft-indikator-alami-bunga-telang',
      summary: 'Artikel hasil penarikan otomatis: Perubahan spektrum warna ekstrak Clitoria ternatea dari merah keunguan (asam) hingga hijau kekuningan (basa).',
      content: `
Bunga telang (*Clitoria ternatea*) mengandung senyawa metabolit sekunder antosianin yang sangat peka terhadap perubahan konsentrasi ion hidrogen. Pada suasana asam pekat (pH 1-3), larutan berwarna merah muda keunguan, pada pH netral (pH 7) berwarna biru khas, dan pada suasana basa kuat (pH > 11) berubah menjadi hijau zaitun hingga kuning cerah.
      `,
      sourceName: 'Edukasi Kimia Nusantara',
      sourceUrl: 'https://example.com/journal/bunga-telang-indikator',
      status: 'DRAFT',
      publishedAt: null,
    },
  });

  // 7. Seed Default RSS Source for Admin
  await prisma.rssSource.upsert({
    where: { id: 'rss-sciencedaily' },
    update: {},
    create: {
      id: 'rss-sciencedaily',
      name: 'ScienceDaily - Chemistry News Feed',
      feedUrl: 'https://www.sciencedaily.com/rss/matter_energy/chemistry.xml',
      isActive: true,
      lastFetchedAt: new Date(),
    },
  });

  await prisma.rssSource.upsert({
    where: { id: 'rss-chemed' },
    update: {},
    create: {
      id: 'rss-chemed',
      name: 'ChemEd Xchange - Chemistry Education Feed',
      feedUrl: 'https://www.chemedx.org/rss.xml',
      isActive: true,
      lastFetchedAt: new Date(),
    },
  });

  // 8. Seed Initial Activity Logs
  await prisma.activityLog.createMany({
    data: [
      {
        userId: admin.id,
        action: 'SYSTEM_INIT',
        description: 'Sistem AvicyLab diinisialisasi dengan konfigurasi Scientific Emerald.',
      },
      {
        userId: teacher.id,
        action: 'MODULE_PUBLISH',
        description: 'Guru menerbitkan 4 Modul Pembelajaran Utama Kimia Asam Basa.',
      },
      {
        userId: teacher.id,
        action: 'CURATE_ARTICLE',
        description: 'Guru menyetujui artikel "Inovasi Membran Nano" ke feed Siswa.',
      },
    ],
  });

  console.log('--- AvicyLab Database Seeding Completed Successfully! ---');
}
