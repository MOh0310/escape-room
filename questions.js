/**
 * Escape Programmer - Questions Database & Programmatic Generator
 * Contains Daily Challenge questions and a generator that dynamically produces 100+ unique questions per level.
 */

// Daily Challenges Database (Spot the error / كشف الخطأ)
// 100 dedicated daily debugging questions. The app selects one based on the current calendar day.
const dailyChallengesList = [
  {
    "id": "daily_001",
    "code": "// Daily Debug #1\nstruct Player1 {\n    int id;\n    void load1() { std::cout << id; }\n} // Debug this line\n\nint main() {\n    Player1 obj;\n    return 0;\n}",
    "question": "أين الخطأ البرمجي في تعريف Player1؟",
    "options": [
      "يجب حذف كلمة struct",
      "نقصان الفاصلة المنقوطة (;) بعد إغلاق تعريف الـ struct أو class",
      "لا يمكن تعريف دالة داخل struct",
      "الدالة main يجب أن تكون void"
    ],
    "answer": "نقصان الفاصلة المنقوطة (;) بعد إغلاق تعريف الـ struct أو class"
  },
  {
    "id": "daily_002",
    "code": "// Daily Debug #2\nint main() {\n    int &ref;\n    int count = 6;\n    ref = count;\n    std::cout << ref;\n}",
    "question": "لماذا يفشل هذا الكود عند الترجمة؟",
    "options": [
      "لا يمكن طباعة Reference باستخدام cout",
      "المتغير يجب أن يكون float",
      "يجب وضع ref داخل مؤشر",
      "المرجع Reference يجب تهيئته فور تعريفه ولا يجوز تركه بدون متغير يشير إليه"
    ],
    "answer": "المرجع Reference يجب تهيئته فور تعريفه ولا يجوز تركه بدون متغير يشير إليه"
  },
  {
    "id": "daily_003",
    "code": "// Daily Debug #3\nint main() {\n    const int limit = 7;\n    int *p = &limit;\n    *p = 17;\n    std::cout << limit;\n}",
    "question": "ما سبب خطأ الـ const-correctness في هذا الكود؟",
    "options": [
      "لا يمكن تعريف const داخل main",
      "المؤشرات لا تعمل مع int",
      "لا يمكن وضع عنوان متغير const داخل مؤشر عادي int*؛ يجب استخدام const int*",
      "cout لا يطبع الثوابت"
    ],
    "answer": "لا يمكن وضع عنوان متغير const داخل مؤشر عادي int*؛ يجب استخدام const int*"
  },
  {
    "id": "daily_004",
    "code": "// Daily Debug #4\nint main() {\n    int *p = new int(8);\n    delete p;\n    std::cout << *p;\n}",
    "question": "ما المشكلة الخطيرة في آخر سطر؟",
    "options": [
      "استخدام المؤشر بعد delete يسبب Dangling Pointer وسلوكاً غير محدد",
      "يجب استخدام delete[] دائماً",
      "new لا تعمل مع int",
      "القيمة المطبوعة دائماً صفر"
    ],
    "answer": "استخدام المؤشر بعد delete يسبب Dangling Pointer وسلوكاً غير محدد"
  },
  {
    "id": "daily_005",
    "code": "// Daily Debug #5\nint main() {\n    int *ids = new int[9];\n    // ...\n    delete ids;\n}",
    "question": "ما الخطأ في تحرير الذاكرة هنا؟",
    "options": [
      "يجب عدم تحرير الذاكرة أبداً",
      "يجب استخدام free مع new[]",
      "المصفوفة المحجوزة بـ new[] يجب تحريرها باستخدام delete[] وليس delete",
      "delete للمتغيرات المفردة والمصفوفات نفس الشيء"
    ],
    "answer": "المصفوفة المحجوزة بـ new[] يجب تحريرها باستخدام delete[] وليس delete"
  },
  {
    "id": "daily_006",
    "code": "// Daily Debug #6\nint* check1() {\n    int total = 6;\n    return &total;\n}\n\nint main() {\n    int *p = check1();\n    std::cout << *p;\n}",
    "question": "لماذا يعتبر المؤشر الراجع من الدالة غير آمن؟",
    "options": [
      "الدالة ترجع عنوان متغير محلي يختفي بعد انتهاء الدالة",
      "المشكلة في اسم الدالة فقط",
      "لا يجوز للدوال إرجاع مؤشرات أبداً",
      "cout لا يطبع القيم القادمة من الدوال"
    ],
    "answer": "الدالة ترجع عنوان متغير محلي يختفي بعد انتهاء الدالة"
  },
  {
    "id": "daily_007",
    "code": "// Daily Debug #7\nint main() {\n    int arr[5] = {1, 2, 3, 4, 5};\n    std::cout << arr[5];\n}",
    "question": "ما الخطأ في الوصول إلى عنصر المصفوفة؟",
    "options": [
      "المصفوفات في C++ تبدأ من 1",
      "لا يمكن طباعة عناصر المصفوفة",
      "الفهرس المستخدم خارج حدود المصفوفة لأن آخر فهرس صحيح هو الحجم ناقص 1",
      "يجب وضع المصفوفة داخل class"
    ],
    "answer": "الفهرس المستخدم خارج حدود المصفوفة لأن آخر فهرس صحيح هو الحجم ناقص 1"
  },
  {
    "id": "daily_008",
    "code": "// Daily Debug #8\n#include <vector>\nint main() {\n    std::vector<int> v = {8, 9};\n    std::cout << v.at(9);\n}",
    "question": "ما الذي يحدث عند تنفيذ v.at(9) هنا؟",
    "options": [
      "سيتم إضافة عناصر تلقائياً إلى vector",
      "سيتم حذف آخر عنصر",
      "ستطبع القيمة صفر دائماً",
      "الدالة at() تفحص الحدود وستسبب out_of_range عند طلب فهرس غير موجود"
    ],
    "answer": "الدالة at() تفحص الحدود وستسبب out_of_range عند طلب فهرس غير موجود"
  },
  {
    "id": "daily_009",
    "code": "// Daily Debug #9\nint main() {\n    int *p = nullptr;\n    *p = 5;\n    std::cout << *p;\n}",
    "question": "ما سبب خطأ الـ Null Pointer في الكود؟",
    "options": [
      "يجب طباعة p بدل *p فقط",
      "المؤشر nullptr لا يشير إلى ذاكرة صالحة، وكتابة *p تسبب خطأ أثناء التشغيل",
      "nullptr يعني أن المؤشر يشير إلى صفر عادي",
      "المؤشرات لا تحتاج تهيئة"
    ],
    "answer": "المؤشر nullptr لا يشير إلى ذاكرة صالحة، وكتابة *p تسبب خطأ أثناء التشغيل"
  },
  {
    "id": "daily_010",
    "code": "// Daily Debug #10\nclass Base1 {\npublic:\n    ~Base1() { std::cout << \"Base\"; }\n};\nclass Derived1 : public Base1 {\npublic:\n    ~Derived1() { std::cout << \"Derived\"; }\n};\nint main() {\n    Base1 *p = new Derived1();\n    delete p;\n}",
    "question": "ما مشكلة التصميم عند حذف كائن Derived من خلال Base*؟",
    "options": [
      "يجب حذف كلمة public",
      "Derived لا يجوز أن يحتوي destructor",
      "يجب جعل destructor في Base افتراضياً virtual عند الحذف عبر مؤشر Base*",
      "لا يمكن استخدام الوراثة في C++"
    ],
    "answer": "يجب جعل destructor في Base افتراضياً virtual عند الحذف عبر مؤشر Base*"
  },
  {
    "id": "daily_011",
    "code": "// Daily Debug #11\nclass Sensor1 {\n    int secret = 7;\n};\nint main() {\n    Sensor1 obj;\n    std::cout << obj.secret;\n}",
    "question": "لماذا لا يمكن طباعة obj.secret؟",
    "options": [
      "cout لا يطبع أعضاء الكلاس",
      "أعضاء class تكون private افتراضياً، لذلك لا يمكن الوصول إلى secret من main",
      "int لا يمكن أن يكون داخل class",
      "الكائن obj لم يتم إنشاؤه"
    ],
    "answer": "أعضاء class تكون private افتراضياً، لذلك لا يمكن الوصول إلى secret من main"
  },
  {
    "id": "daily_012",
    "code": "// Daily Debug #12\nclass Payment1 {\npublic:\n    int id;\n    Payment1(int x) { id = x; }\n};\nint main() {\n    Payment1 obj;\n}",
    "question": "ما سبب فشل إنشاء الكائن obj؟",
    "options": [
      "يجب حذف public",
      "لا يوجد constructor افتراضي بدون معاملات، لذلك إنشاء obj بدون قيمة يفشل",
      "لا يمكن للكلاس أن يحتوي constructor",
      "يجب أن يكون id من نوع string"
    ],
    "answer": "لا يوجد constructor افتراضي بدون معاملات، لذلك إنشاء obj بدون قيمة يفشل"
  },
  {
    "id": "daily_013",
    "code": "// Daily Debug #13\nclass Cache1 {\n    const int id;\npublic:\n    Cache1(int x) { id = x; }\n};",
    "question": "ما الخطأ في تهيئة العضو const id؟",
    "options": [
      "لا يجوز وجود const داخل class",
      "لا يمكن استقبال int في constructor",
      "عضو const يجب تهيئته في initializer list وليس داخل جسم الـ constructor",
      "يجب أن يكون constructor من نوع void"
    ],
    "answer": "عضو const يجب تهيئته في initializer list وليس داخل جسم الـ constructor"
  },
  {
    "id": "daily_014",
    "code": "// Daily Debug #14\nclass Engine1 {\npublic:\n    static void check1() {\n        std::cout << this;\n    }\n};",
    "question": "لماذا استخدام this داخل static function خطأ؟",
    "options": [
      "this يستخدم فقط داخل main",
      "لا يمكن استخدام this داخل دالة static لأنها لا تعمل على كائن محدد",
      "static function يجب أن ترجع int",
      "cout لا يطبع مؤشرات"
    ],
    "answer": "لا يمكن استخدام this داخل دالة static لأنها لا تعمل على كائن محدد"
  },
  {
    "id": "daily_015",
    "code": "// Daily Debug #15\nclass Base1 {\npublic:\n    void print1() { }\n};\nclass Derived1 : public Base1 {\npublic:\n    void print1() override { }\n};",
    "question": "ما سبب خطأ override في الكود؟",
    "options": [
      "اسم Derived محجوز",
      "لا يجوز استخدام الوراثة مع الدوال",
      "الدالة يجب أن تكون private",
      "استخدام override يفشل لأن الدالة في Base ليست virtual"
    ],
    "answer": "استخدام override يفشل لأن الدالة في Base ليست virtual"
  },
  {
    "id": "daily_016",
    "code": "// Daily Debug #16\n#include <memory>\nint main() {\n    std::unique_ptr<int> p1 = std::make_unique<int>(8);\n    std::unique_ptr<int> p2 = p1;\n}",
    "question": "لماذا لا يمكن تنفيذ p2 = p1؟",
    "options": [
      "يجب استخدام shared_ptr دائماً",
      "make_unique ترجع قيمة عادية وليست مؤشر",
      "unique_ptr لا يخزن int",
      "unique_ptr لا يمكن نسخه لأنه يملك الذاكرة بشكل حصري؛ يجب استخدام std::move لنقل الملكية"
    ],
    "answer": "unique_ptr لا يمكن نسخه لأنه يملك الذاكرة بشكل حصري؛ يجب استخدام std::move لنقل الملكية"
  },
  {
    "id": "daily_017",
    "code": "// Daily Debug #17\n#include <memory>\nint main() {\n    auto p1 = std::make_unique<int>(5);\n    auto p2 = std::move(p1);\n    std::cout << *p1;\n}",
    "question": "ما المشكلة بعد نقل ملكية unique_ptr؟",
    "options": [
      "بعد std::move تصبح p1 غالباً فارغة، و dereference لها غير آمن",
      "std::move ينسخ القيمة مرتين",
      "unique_ptr لا يدعم الطباعة",
      "p2 لا يملك أي ذاكرة"
    ],
    "answer": "بعد std::move تصبح p1 غالباً فارغة، و dereference لها غير آمن"
  },
  {
    "id": "daily_018",
    "code": "// Daily Debug #18\n#include <vector>\nvoid fill(std::vector<int> v) {\n    for (int &x : v) x = 6;\n}\nint main() {\n    std::vector<int> nums = {1,2,3};\n    fill(nums);\n    std::cout << nums[0];\n}",
    "question": "لماذا لا تتغير قيمة nums[0] الأصلية؟",
    "options": [
      "تم تمرير vector بالنسخ، لذلك التعديل حدث على نسخة وليس على vector الأصلي",
      "range-for لا يعمل مع vector",
      "المرجع & داخل الحلقة ممنوع",
      "vector لا يمكن تمريره إلى دالة"
    ],
    "answer": "تم تمرير vector بالنسخ، لذلك التعديل حدث على نسخة وليس على vector الأصلي"
  },
  {
    "id": "daily_019",
    "code": "// Daily Debug #19\n#include <vector>\nint main() {\n    std::vector<int> v = {1, 2, 3};\n    for (auto x : v) {\n        x = 7;\n    }\n    std::cout << v[0];\n}",
    "question": "ما سبب عدم تعديل عناصر v داخل range-for؟",
    "options": [
      "الحلقة تستخدم auto x بالنسخ، لذلك تعديل x لا يغير عناصر vector الأصلية",
      "يجب أن يكون vector ثابتاً const",
      "لا يمكن استخدام auto مع vector",
      "الفهرس v[0] غير صحيح"
    ],
    "answer": "الحلقة تستخدم auto x بالنسخ، لذلك تعديل x لا يغير عناصر vector الأصلية"
  },
  {
    "id": "daily_020",
    "code": "// Daily Debug #20\n#include <vector>\nint main() {\n    std::vector<int> v;\n    v.reserve(8);\n    v[0] = 8;\n}",
    "question": "لماذا v[0] غير آمنة بعد reserve؟",
    "options": [
      "vector لا يدعم الفهرسة",
      "يجب استخدام capacity بدلاً من size",
      "reserve يحذف كل العناصر",
      "reserve يزيد السعة capacity فقط ولا يضيف عناصر، لذلك v[0] خارج الحجم الفعلي"
    ],
    "answer": "reserve يزيد السعة capacity فقط ولا يضيف عناصر، لذلك v[0] خارج الحجم الفعلي"
  },
  {
    "id": "daily_021",
    "code": "// Daily Debug #21\n#include <cstring>\nint main() {\n    char a[] = \"cpp1\";\n    char b[] = \"cpp1\";\n    if (a == b) std::cout << \"same\";\n}",
    "question": "ما الخطأ المنطقي في مقارنة النصوص هنا؟",
    "options": [
      "if لا يعمل مع النصوص",
      "char array لا يمكن أن يحتوي حروفاً",
      "يجب استخدام = بدل ==",
      "المقارنة a == b تقارن العناوين وليس محتوى النص؛ يجب استخدام strcmp أو std::string"
    ],
    "answer": "المقارنة a == b تقارن العناوين وليس محتوى النص؛ يجب استخدام strcmp أو std::string"
  },
  {
    "id": "daily_022",
    "code": "// Daily Debug #22\nint main() {\n    int total;\n    std::cout << total;\n}",
    "question": "ما المشكلة في طباعة المتغير المحلي مباشرة؟",
    "options": [
      "cout يحتاج متغير const فقط",
      "المتغير المحلي غير مهيأ، وقراءة قيمته تسبب قيمة غير معروفة وسلوكاً غير محدد",
      "لا يمكن تعريف متغير داخل main",
      "كل متغير int يبدأ تلقائياً من صفر دائماً"
    ],
    "answer": "المتغير المحلي غير مهيأ، وقراءة قيمته تسبب قيمة غير معروفة وسلوكاً غير محدد"
  },
  {
    "id": "daily_023",
    "code": "// Daily Debug #23\nint main() {\n    int attempts = 0;\n    while (attempts = 4) {\n        std::cout << attempts;\n    }\n}",
    "question": "ما الخطأ المنطقي في شرط while؟",
    "options": [
      "تم استخدام الإسناد = داخل شرط while بدلاً من المقارنة == مما يجعل الشرط لا ينتهي",
      "يجب تعريف attempts كـ double",
      "cout داخل while ممنوع",
      "while لا تقبل أرقاماً"
    ],
    "answer": "تم استخدام الإسناد = داخل شرط while بدلاً من المقارنة == مما يجعل الشرط لا ينتهي"
  },
  {
    "id": "daily_024",
    "code": "// Daily Debug #24\nint main() {\n    int mode = 1;\n    switch (mode) {\n        case 1: std::cout << \"A1\";\n        case 2: std::cout << \"B1\"; break;\n    }\n}",
    "question": "لماذا قد يطبع البرنامج A ثم B؟",
    "options": [
      "نقصان break بعد case 1 يسبب Fall-through وطباعة أكثر من حالة",
      "switch يبدأ دائماً من آخر case",
      "لا يمكن استخدام break في switch",
      "case يجب أن يكون نصاً string"
    ],
    "answer": "نقصان break بعد case 1 يسبب Fall-through وطباعة أكثر من حالة"
  },
  {
    "id": "daily_025",
    "code": "// Daily Debug #25\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v = {1, 5, 5, 3};\n    std::remove(v.begin(), v.end(), 5);\n    std::cout << v.size();\n}",
    "question": "لماذا لا يتغير حجم vector بعد std::remove فقط؟",
    "options": [
      "size() يحسب السعة capacity",
      "vector لا يدعم remove",
      "std::remove يحذف كل العناصر دائماً",
      "std::remove لا يحذف فعلياً من vector؛ يجب استخدام erase مع remove"
    ],
    "answer": "std::remove لا يحذف فعلياً من vector؛ يجب استخدام erase مع remove"
  },
  {
    "id": "daily_026",
    "code": "// Daily Debug #26\nstruct Sensor2 {\n    int id;\n    void read2() { std::cout << id; }\n} // Debug this line\n\nint main() {\n    Sensor2 obj;\n    return 0;\n}",
    "question": "أين الخطأ البرمجي في تعريف Sensor2؟",
    "options": [
      "الدالة main يجب أن تكون void",
      "لا يمكن تعريف دالة داخل struct",
      "نقصان الفاصلة المنقوطة (;) بعد إغلاق تعريف الـ struct أو class",
      "يجب حذف كلمة struct"
    ],
    "answer": "نقصان الفاصلة المنقوطة (;) بعد إغلاق تعريف الـ struct أو class"
  },
  {
    "id": "daily_027",
    "code": "// Daily Debug #27\nint main() {\n    int &ref;\n    int value = 10;\n    ref = value;\n    std::cout << ref;\n}",
    "question": "لماذا يفشل هذا الكود عند الترجمة؟",
    "options": [
      "يجب وضع ref داخل مؤشر",
      "المتغير يجب أن يكون float",
      "لا يمكن طباعة Reference باستخدام cout",
      "المرجع Reference يجب تهيئته فور تعريفه ولا يجوز تركه بدون متغير يشير إليه"
    ],
    "answer": "المرجع Reference يجب تهيئته فور تعريفه ولا يجوز تركه بدون متغير يشير إليه"
  },
  {
    "id": "daily_028",
    "code": "// Daily Debug #28\nint main() {\n    const int limit = 11;\n    int *p = &limit;\n    *p = 21;\n    std::cout << limit;\n}",
    "question": "ما سبب خطأ الـ const-correctness في هذا الكود؟",
    "options": [
      "لا يمكن تعريف const داخل main",
      "المؤشرات لا تعمل مع int",
      "cout لا يطبع الثوابت",
      "لا يمكن وضع عنوان متغير const داخل مؤشر عادي int*؛ يجب استخدام const int*"
    ],
    "answer": "لا يمكن وضع عنوان متغير const داخل مؤشر عادي int*؛ يجب استخدام const int*"
  },
  {
    "id": "daily_029",
    "code": "// Daily Debug #29\nint main() {\n    int *p = new int(8);\n    delete p;\n    std::cout << *p;\n}",
    "question": "ما المشكلة الخطيرة في آخر سطر؟",
    "options": [
      "استخدام المؤشر بعد delete يسبب Dangling Pointer وسلوكاً غير محدد",
      "يجب استخدام delete[] دائماً",
      "new لا تعمل مع int",
      "القيمة المطبوعة دائماً صفر"
    ],
    "answer": "استخدام المؤشر بعد delete يسبب Dangling Pointer وسلوكاً غير محدد"
  },
  {
    "id": "daily_030",
    "code": "// Daily Debug #30\nint main() {\n    int *items = new int[5];\n    // ...\n    delete items;\n}",
    "question": "ما الخطأ في تحرير الذاكرة هنا؟",
    "options": [
      "يجب عدم تحرير الذاكرة أبداً",
      "المصفوفة المحجوزة بـ new[] يجب تحريرها باستخدام delete[] وليس delete",
      "delete للمتغيرات المفردة والمصفوفات نفس الشيء",
      "يجب استخدام free مع new[]"
    ],
    "answer": "المصفوفة المحجوزة بـ new[] يجب تحريرها باستخدام delete[] وليس delete"
  },
  {
    "id": "daily_031",
    "code": "// Daily Debug #31\nint* update2() {\n    int x = 10;\n    return &x;\n}\n\nint main() {\n    int *p = update2();\n    std::cout << *p;\n}",
    "question": "لماذا يعتبر المؤشر الراجع من الدالة غير آمن؟",
    "options": [
      "المشكلة في اسم الدالة فقط",
      "cout لا يطبع القيم القادمة من الدوال",
      "لا يجوز للدوال إرجاع مؤشرات أبداً",
      "الدالة ترجع عنوان متغير محلي يختفي بعد انتهاء الدالة"
    ],
    "answer": "الدالة ترجع عنوان متغير محلي يختفي بعد انتهاء الدالة"
  },
  {
    "id": "daily_032",
    "code": "// Daily Debug #32\nint main() {\n    int arr[6] = {1, 2, 3, 4, 5};\n    std::cout << arr[6];\n}",
    "question": "ما الخطأ في الوصول إلى عنصر المصفوفة؟",
    "options": [
      "يجب وضع المصفوفة داخل class",
      "المصفوفات في C++ تبدأ من 1",
      "لا يمكن طباعة عناصر المصفوفة",
      "الفهرس المستخدم خارج حدود المصفوفة لأن آخر فهرس صحيح هو الحجم ناقص 1"
    ],
    "answer": "الفهرس المستخدم خارج حدود المصفوفة لأن آخر فهرس صحيح هو الحجم ناقص 1"
  },
  {
    "id": "daily_033",
    "code": "// Daily Debug #33\n#include <vector>\nint main() {\n    std::vector<int> v = {8, 9};\n    std::cout << v.at(10);\n}",
    "question": "ما الذي يحدث عند تنفيذ v.at(10) هنا؟",
    "options": [
      "الدالة at() تفحص الحدود وستسبب out_of_range عند طلب فهرس غير موجود",
      "سيتم إضافة عناصر تلقائياً إلى vector",
      "ستطبع القيمة صفر دائماً",
      "سيتم حذف آخر عنصر"
    ],
    "answer": "الدالة at() تفحص الحدود وستسبب out_of_range عند طلب فهرس غير موجود"
  },
  {
    "id": "daily_034",
    "code": "// Daily Debug #34\nint main() {\n    int *p = nullptr;\n    *p = 9;\n    std::cout << *p;\n}",
    "question": "ما سبب خطأ الـ Null Pointer في الكود؟",
    "options": [
      "المؤشر nullptr لا يشير إلى ذاكرة صالحة، وكتابة *p تسبب خطأ أثناء التشغيل",
      "المؤشرات لا تحتاج تهيئة",
      "يجب طباعة p بدل *p فقط",
      "nullptr يعني أن المؤشر يشير إلى صفر عادي"
    ],
    "answer": "المؤشر nullptr لا يشير إلى ذاكرة صالحة، وكتابة *p تسبب خطأ أثناء التشغيل"
  },
  {
    "id": "daily_035",
    "code": "// Daily Debug #35\nclass Base2 {\npublic:\n    ~Base2() { std::cout << \"Base\"; }\n};\nclass Derived2 : public Base2 {\npublic:\n    ~Derived2() { std::cout << \"Derived\"; }\n};\nint main() {\n    Base2 *p = new Derived2();\n    delete p;\n}",
    "question": "ما مشكلة التصميم عند حذف كائن Derived من خلال Base*؟",
    "options": [
      "لا يمكن استخدام الوراثة في C++",
      "Derived لا يجوز أن يحتوي destructor",
      "يجب حذف كلمة public",
      "يجب جعل destructor في Base افتراضياً virtual عند الحذف عبر مؤشر Base*"
    ],
    "answer": "يجب جعل destructor في Base افتراضياً virtual عند الحذف عبر مؤشر Base*"
  },
  {
    "id": "daily_036",
    "code": "// Daily Debug #36\nclass Cache2 {\n    int secret = 11;\n};\nint main() {\n    Cache2 obj;\n    std::cout << obj.secret;\n}",
    "question": "لماذا لا يمكن طباعة obj.secret؟",
    "options": [
      "int لا يمكن أن يكون داخل class",
      "الكائن obj لم يتم إنشاؤه",
      "أعضاء class تكون private افتراضياً، لذلك لا يمكن الوصول إلى secret من main",
      "cout لا يطبع أعضاء الكلاس"
    ],
    "answer": "أعضاء class تكون private افتراضياً، لذلك لا يمكن الوصول إلى secret من main"
  },
  {
    "id": "daily_037",
    "code": "// Daily Debug #37\nclass Engine2 {\npublic:\n    int id;\n    Engine2(int x) { id = x; }\n};\nint main() {\n    Engine2 obj;\n}",
    "question": "ما سبب فشل إنشاء الكائن obj؟",
    "options": [
      "لا يمكن للكلاس أن يحتوي constructor",
      "لا يوجد constructor افتراضي بدون معاملات، لذلك إنشاء obj بدون قيمة يفشل",
      "يجب أن يكون id من نوع string",
      "يجب حذف public"
    ],
    "answer": "لا يوجد constructor افتراضي بدون معاملات، لذلك إنشاء obj بدون قيمة يفشل"
  },
  {
    "id": "daily_038",
    "code": "// Daily Debug #38\nclass User2 {\n    const int id;\npublic:\n    User2(int x) { id = x; }\n};",
    "question": "ما الخطأ في تهيئة العضو const id؟",
    "options": [
      "لا يمكن استقبال int في constructor",
      "يجب أن يكون constructor من نوع void",
      "لا يجوز وجود const داخل class",
      "عضو const يجب تهيئته في initializer list وليس داخل جسم الـ constructor"
    ],
    "answer": "عضو const يجب تهيئته في initializer list وليس داخل جسم الـ constructor"
  },
  {
    "id": "daily_039",
    "code": "// Daily Debug #39\nclass Packet2 {\npublic:\n    static void update2() {\n        std::cout << this;\n    }\n};",
    "question": "لماذا استخدام this داخل static function خطأ؟",
    "options": [
      "this يستخدم فقط داخل main",
      "static function يجب أن ترجع int",
      "cout لا يطبع مؤشرات",
      "لا يمكن استخدام this داخل دالة static لأنها لا تعمل على كائن محدد"
    ],
    "answer": "لا يمكن استخدام this داخل دالة static لأنها لا تعمل على كائن محدد"
  },
  {
    "id": "daily_040",
    "code": "// Daily Debug #40\nclass Base2 {\npublic:\n    void calculate2() { }\n};\nclass Derived2 : public Base2 {\npublic:\n    void calculate2() override { }\n};",
    "question": "ما سبب خطأ override في الكود؟",
    "options": [
      "الدالة يجب أن تكون private",
      "اسم Derived محجوز",
      "استخدام override يفشل لأن الدالة في Base ليست virtual",
      "لا يجوز استخدام الوراثة مع الدوال"
    ],
    "answer": "استخدام override يفشل لأن الدالة في Base ليست virtual"
  },
  {
    "id": "daily_041",
    "code": "// Daily Debug #41\n#include <memory>\nint main() {\n    std::unique_ptr<int> p1 = std::make_unique<int>(8);\n    std::unique_ptr<int> p2 = p1;\n}",
    "question": "لماذا لا يمكن تنفيذ p2 = p1؟",
    "options": [
      "unique_ptr لا يخزن int",
      "يجب استخدام shared_ptr دائماً",
      "unique_ptr لا يمكن نسخه لأنه يملك الذاكرة بشكل حصري؛ يجب استخدام std::move لنقل الملكية",
      "make_unique ترجع قيمة عادية وليست مؤشر"
    ],
    "answer": "unique_ptr لا يمكن نسخه لأنه يملك الذاكرة بشكل حصري؛ يجب استخدام std::move لنقل الملكية"
  },
  {
    "id": "daily_042",
    "code": "// Daily Debug #42\n#include <memory>\nint main() {\n    auto p1 = std::make_unique<int>(9);\n    auto p2 = std::move(p1);\n    std::cout << *p1;\n}",
    "question": "ما المشكلة بعد نقل ملكية unique_ptr؟",
    "options": [
      "p2 لا يملك أي ذاكرة",
      "std::move ينسخ القيمة مرتين",
      "بعد std::move تصبح p1 غالباً فارغة، و dereference لها غير آمن",
      "unique_ptr لا يدعم الطباعة"
    ],
    "answer": "بعد std::move تصبح p1 غالباً فارغة، و dereference لها غير آمن"
  },
  {
    "id": "daily_043",
    "code": "// Daily Debug #43\n#include <vector>\nvoid fill(std::vector<int> v) {\n    for (int &x : v) x = 10;\n}\nint main() {\n    std::vector<int> nums = {1,2,3};\n    fill(nums);\n    std::cout << nums[0];\n}",
    "question": "لماذا لا تتغير قيمة nums[0] الأصلية؟",
    "options": [
      "المرجع & داخل الحلقة ممنوع",
      "vector لا يمكن تمريره إلى دالة",
      "تم تمرير vector بالنسخ، لذلك التعديل حدث على نسخة وليس على vector الأصلي",
      "range-for لا يعمل مع vector"
    ],
    "answer": "تم تمرير vector بالنسخ، لذلك التعديل حدث على نسخة وليس على vector الأصلي"
  },
  {
    "id": "daily_044",
    "code": "// Daily Debug #44\n#include <vector>\nint main() {\n    std::vector<int> v = {1, 2, 3};\n    for (auto x : v) {\n        x = 11;\n    }\n    std::cout << v[0];\n}",
    "question": "ما سبب عدم تعديل عناصر v داخل range-for؟",
    "options": [
      "الحلقة تستخدم auto x بالنسخ، لذلك تعديل x لا يغير عناصر vector الأصلية",
      "الفهرس v[0] غير صحيح",
      "يجب أن يكون vector ثابتاً const",
      "لا يمكن استخدام auto مع vector"
    ],
    "answer": "الحلقة تستخدم auto x بالنسخ، لذلك تعديل x لا يغير عناصر vector الأصلية"
  },
  {
    "id": "daily_045",
    "code": "// Daily Debug #45\n#include <vector>\nint main() {\n    std::vector<int> v;\n    v.reserve(8);\n    v[0] = 8;\n}",
    "question": "لماذا v[0] غير آمنة بعد reserve؟",
    "options": [
      "reserve يزيد السعة capacity فقط ولا يضيف عناصر، لذلك v[0] خارج الحجم الفعلي",
      "vector لا يدعم الفهرسة",
      "يجب استخدام capacity بدلاً من size",
      "reserve يحذف كل العناصر"
    ],
    "answer": "reserve يزيد السعة capacity فقط ولا يضيف عناصر، لذلك v[0] خارج الحجم الفعلي"
  },
  {
    "id": "daily_046",
    "code": "// Daily Debug #46\n#include <cstring>\nint main() {\n    char a[] = \"cpp2\";\n    char b[] = \"cpp2\";\n    if (a == b) std::cout << \"same\";\n}",
    "question": "ما الخطأ المنطقي في مقارنة النصوص هنا؟",
    "options": [
      "يجب استخدام = بدل ==",
      "char array لا يمكن أن يحتوي حروفاً",
      "if لا يعمل مع النصوص",
      "المقارنة a == b تقارن العناوين وليس محتوى النص؛ يجب استخدام strcmp أو std::string"
    ],
    "answer": "المقارنة a == b تقارن العناوين وليس محتوى النص؛ يجب استخدام strcmp أو std::string"
  },
  {
    "id": "daily_047",
    "code": "// Daily Debug #47\nint main() {\n    int x;\n    std::cout << x;\n}",
    "question": "ما المشكلة في طباعة المتغير المحلي مباشرة؟",
    "options": [
      "المتغير المحلي غير مهيأ، وقراءة قيمته تسبب قيمة غير معروفة وسلوكاً غير محدد",
      "كل متغير int يبدأ تلقائياً من صفر دائماً",
      "لا يمكن تعريف متغير داخل main",
      "cout يحتاج متغير const فقط"
    ],
    "answer": "المتغير المحلي غير مهيأ، وقراءة قيمته تسبب قيمة غير معروفة وسلوكاً غير محدد"
  },
  {
    "id": "daily_048",
    "code": "// Daily Debug #48\nint main() {\n    int attempts = 0;\n    while (attempts = 5) {\n        std::cout << attempts;\n    }\n}",
    "question": "ما الخطأ المنطقي في شرط while؟",
    "options": [
      "cout داخل while ممنوع",
      "يجب تعريف attempts كـ double",
      "while لا تقبل أرقاماً",
      "تم استخدام الإسناد = داخل شرط while بدلاً من المقارنة == مما يجعل الشرط لا ينتهي"
    ],
    "answer": "تم استخدام الإسناد = داخل شرط while بدلاً من المقارنة == مما يجعل الشرط لا ينتهي"
  },
  {
    "id": "daily_049",
    "code": "// Daily Debug #49\nint main() {\n    int mode = 1;\n    switch (mode) {\n        case 1: std::cout << \"A2\";\n        case 2: std::cout << \"B2\"; break;\n    }\n}",
    "question": "لماذا قد يطبع البرنامج A ثم B؟",
    "options": [
      "case يجب أن يكون نصاً string",
      "نقصان break بعد case 1 يسبب Fall-through وطباعة أكثر من حالة",
      "switch يبدأ دائماً من آخر case",
      "لا يمكن استخدام break في switch"
    ],
    "answer": "نقصان break بعد case 1 يسبب Fall-through وطباعة أكثر من حالة"
  },
  {
    "id": "daily_050",
    "code": "// Daily Debug #50\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v = {1, 9, 9, 3};\n    std::remove(v.begin(), v.end(), 9);\n    std::cout << v.size();\n}",
    "question": "لماذا لا يتغير حجم vector بعد std::remove فقط؟",
    "options": [
      "std::remove يحذف كل العناصر دائماً",
      "vector لا يدعم remove",
      "std::remove لا يحذف فعلياً من vector؛ يجب استخدام erase مع remove",
      "size() يحسب السعة capacity"
    ],
    "answer": "std::remove لا يحذف فعلياً من vector؛ يجب استخدام erase مع remove"
  },
  {
    "id": "daily_051",
    "code": "// Daily Debug #51\nstruct Cache3 {\n    int id;\n    void load3() { std::cout << id; }\n} // Debug this line\n\nint main() {\n    Cache3 obj;\n    return 0;\n}",
    "question": "أين الخطأ البرمجي في تعريف Cache3؟",
    "options": [
      "نقصان الفاصلة المنقوطة (;) بعد إغلاق تعريف الـ struct أو class",
      "يجب حذف كلمة struct",
      "الدالة main يجب أن تكون void",
      "لا يمكن تعريف دالة داخل struct"
    ],
    "answer": "نقصان الفاصلة المنقوطة (;) بعد إغلاق تعريف الـ struct أو class"
  },
  {
    "id": "daily_052",
    "code": "// Daily Debug #52\nint main() {\n    int &ref;\n    int index = 14;\n    ref = index;\n    std::cout << ref;\n}",
    "question": "لماذا يفشل هذا الكود عند الترجمة؟",
    "options": [
      "لا يمكن طباعة Reference باستخدام cout",
      "يجب وضع ref داخل مؤشر",
      "المتغير يجب أن يكون float",
      "المرجع Reference يجب تهيئته فور تعريفه ولا يجوز تركه بدون متغير يشير إليه"
    ],
    "answer": "المرجع Reference يجب تهيئته فور تعريفه ولا يجوز تركه بدون متغير يشير إليه"
  },
  {
    "id": "daily_053",
    "code": "// Daily Debug #53\nint main() {\n    const int limit = 11;\n    int *p = &limit;\n    *p = 21;\n    std::cout << limit;\n}",
    "question": "ما سبب خطأ الـ const-correctness في هذا الكود؟",
    "options": [
      "cout لا يطبع الثوابت",
      "لا يمكن وضع عنوان متغير const داخل مؤشر عادي int*؛ يجب استخدام const int*",
      "المؤشرات لا تعمل مع int",
      "لا يمكن تعريف const داخل main"
    ],
    "answer": "لا يمكن وضع عنوان متغير const داخل مؤشر عادي int*؛ يجب استخدام const int*"
  },
  {
    "id": "daily_054",
    "code": "// Daily Debug #54\nint main() {\n    int *p = new int(12);\n    delete p;\n    std::cout << *p;\n}",
    "question": "ما المشكلة الخطيرة في آخر سطر؟",
    "options": [
      "استخدام المؤشر بعد delete يسبب Dangling Pointer وسلوكاً غير محدد",
      "القيمة المطبوعة دائماً صفر",
      "يجب استخدام delete[] دائماً",
      "new لا تعمل مع int"
    ],
    "answer": "استخدام المؤشر بعد delete يسبب Dangling Pointer وسلوكاً غير محدد"
  },
  {
    "id": "daily_055",
    "code": "// Daily Debug #55\nint main() {\n    int *scores = new int[6];\n    // ...\n    delete scores;\n}",
    "question": "ما الخطأ في تحرير الذاكرة هنا؟",
    "options": [
      "يجب عدم تحرير الذاكرة أبداً",
      "delete للمتغيرات المفردة والمصفوفات نفس الشيء",
      "يجب استخدام free مع new[]",
      "المصفوفة المحجوزة بـ new[] يجب تحريرها باستخدام delete[] وليس delete"
    ],
    "answer": "المصفوفة المحجوزة بـ new[] يجب تحريرها باستخدام delete[] وليس delete"
  },
  {
    "id": "daily_056",
    "code": "// Daily Debug #56\nint* check3() {\n    int level = 14;\n    return &level;\n}\n\nint main() {\n    int *p = check3();\n    std::cout << *p;\n}",
    "question": "لماذا يعتبر المؤشر الراجع من الدالة غير آمن؟",
    "options": [
      "المشكلة في اسم الدالة فقط",
      "لا يجوز للدوال إرجاع مؤشرات أبداً",
      "cout لا يطبع القيم القادمة من الدوال",
      "الدالة ترجع عنوان متغير محلي يختفي بعد انتهاء الدالة"
    ],
    "answer": "الدالة ترجع عنوان متغير محلي يختفي بعد انتهاء الدالة"
  },
  {
    "id": "daily_057",
    "code": "// Daily Debug #57\nint main() {\n    int arr[7] = {1, 2, 3, 4, 5};\n    std::cout << arr[7];\n}",
    "question": "ما الخطأ في الوصول إلى عنصر المصفوفة؟",
    "options": [
      "يجب وضع المصفوفة داخل class",
      "المصفوفات في C++ تبدأ من 1",
      "لا يمكن طباعة عناصر المصفوفة",
      "الفهرس المستخدم خارج حدود المصفوفة لأن آخر فهرس صحيح هو الحجم ناقص 1"
    ],
    "answer": "الفهرس المستخدم خارج حدود المصفوفة لأن آخر فهرس صحيح هو الحجم ناقص 1"
  },
  {
    "id": "daily_058",
    "code": "// Daily Debug #58\n#include <vector>\nint main() {\n    std::vector<int> v = {12, 13};\n    std::cout << v.at(11);\n}",
    "question": "ما الذي يحدث عند تنفيذ v.at(11) هنا؟",
    "options": [
      "الدالة at() تفحص الحدود وستسبب out_of_range عند طلب فهرس غير موجود",
      "ستطبع القيمة صفر دائماً",
      "سيتم حذف آخر عنصر",
      "سيتم إضافة عناصر تلقائياً إلى vector"
    ],
    "answer": "الدالة at() تفحص الحدود وستسبب out_of_range عند طلب فهرس غير موجود"
  },
  {
    "id": "daily_059",
    "code": "// Daily Debug #59\nint main() {\n    int *p = nullptr;\n    *p = 13;\n    std::cout << *p;\n}",
    "question": "ما سبب خطأ الـ Null Pointer في الكود؟",
    "options": [
      "nullptr يعني أن المؤشر يشير إلى صفر عادي",
      "المؤشر nullptr لا يشير إلى ذاكرة صالحة، وكتابة *p تسبب خطأ أثناء التشغيل",
      "المؤشرات لا تحتاج تهيئة",
      "يجب طباعة p بدل *p فقط"
    ],
    "answer": "المؤشر nullptr لا يشير إلى ذاكرة صالحة، وكتابة *p تسبب خطأ أثناء التشغيل"
  },
  {
    "id": "daily_060",
    "code": "// Daily Debug #60\nclass Base3 {\npublic:\n    ~Base3() { std::cout << \"Base\"; }\n};\nclass Derived3 : public Base3 {\npublic:\n    ~Derived3() { std::cout << \"Derived\"; }\n};\nint main() {\n    Base3 *p = new Derived3();\n    delete p;\n}",
    "question": "ما مشكلة التصميم عند حذف كائن Derived من خلال Base*؟",
    "options": [
      "لا يمكن استخدام الوراثة في C++",
      "يجب حذف كلمة public",
      "Derived لا يجوز أن يحتوي destructor",
      "يجب جعل destructor في Base افتراضياً virtual عند الحذف عبر مؤشر Base*"
    ],
    "answer": "يجب جعل destructor في Base افتراضياً virtual عند الحذف عبر مؤشر Base*"
  },
  {
    "id": "daily_061",
    "code": "// Daily Debug #61\nclass User3 {\n    int secret = 11;\n};\nint main() {\n    User3 obj;\n    std::cout << obj.secret;\n}",
    "question": "لماذا لا يمكن طباعة obj.secret؟",
    "options": [
      "cout لا يطبع أعضاء الكلاس",
      "int لا يمكن أن يكون داخل class",
      "أعضاء class تكون private افتراضياً، لذلك لا يمكن الوصول إلى secret من main",
      "الكائن obj لم يتم إنشاؤه"
    ],
    "answer": "أعضاء class تكون private افتراضياً، لذلك لا يمكن الوصول إلى secret من main"
  },
  {
    "id": "daily_062",
    "code": "// Daily Debug #62\nclass Packet3 {\npublic:\n    int id;\n    Packet3(int x) { id = x; }\n};\nint main() {\n    Packet3 obj;\n}",
    "question": "ما سبب فشل إنشاء الكائن obj؟",
    "options": [
      "يجب حذف public",
      "لا يوجد constructor افتراضي بدون معاملات، لذلك إنشاء obj بدون قيمة يفشل",
      "لا يمكن للكلاس أن يحتوي constructor",
      "يجب أن يكون id من نوع string"
    ],
    "answer": "لا يوجد constructor افتراضي بدون معاملات، لذلك إنشاء obj بدون قيمة يفشل"
  },
  {
    "id": "daily_063",
    "code": "// Daily Debug #63\nclass Player3 {\n    const int id;\npublic:\n    Player3(int x) { id = x; }\n};",
    "question": "ما الخطأ في تهيئة العضو const id؟",
    "options": [
      "يجب أن يكون constructor من نوع void",
      "لا يجوز وجود const داخل class",
      "لا يمكن استقبال int في constructor",
      "عضو const يجب تهيئته في initializer list وليس داخل جسم الـ constructor"
    ],
    "answer": "عضو const يجب تهيئته في initializer list وليس داخل جسم الـ constructor"
  },
  {
    "id": "daily_064",
    "code": "// Daily Debug #64\nclass Logger3 {\npublic:\n    static void check3() {\n        std::cout << this;\n    }\n};",
    "question": "لماذا استخدام this داخل static function خطأ؟",
    "options": [
      "this يستخدم فقط داخل main",
      "cout لا يطبع مؤشرات",
      "لا يمكن استخدام this داخل دالة static لأنها لا تعمل على كائن محدد",
      "static function يجب أن ترجع int"
    ],
    "answer": "لا يمكن استخدام this داخل دالة static لأنها لا تعمل على كائن محدد"
  },
  {
    "id": "daily_065",
    "code": "// Daily Debug #65\nclass Base3 {\npublic:\n    void print3() { }\n};\nclass Derived3 : public Base3 {\npublic:\n    void print3() override { }\n};",
    "question": "ما سبب خطأ override في الكود؟",
    "options": [
      "الدالة يجب أن تكون private",
      "استخدام override يفشل لأن الدالة في Base ليست virtual",
      "اسم Derived محجوز",
      "لا يجوز استخدام الوراثة مع الدوال"
    ],
    "answer": "استخدام override يفشل لأن الدالة في Base ليست virtual"
  },
  {
    "id": "daily_066",
    "code": "// Daily Debug #66\n#include <memory>\nint main() {\n    std::unique_ptr<int> p1 = std::make_unique<int>(12);\n    std::unique_ptr<int> p2 = p1;\n}",
    "question": "لماذا لا يمكن تنفيذ p2 = p1؟",
    "options": [
      "make_unique ترجع قيمة عادية وليست مؤشر",
      "يجب استخدام shared_ptr دائماً",
      "unique_ptr لا يخزن int",
      "unique_ptr لا يمكن نسخه لأنه يملك الذاكرة بشكل حصري؛ يجب استخدام std::move لنقل الملكية"
    ],
    "answer": "unique_ptr لا يمكن نسخه لأنه يملك الذاكرة بشكل حصري؛ يجب استخدام std::move لنقل الملكية"
  },
  {
    "id": "daily_067",
    "code": "// Daily Debug #67\n#include <memory>\nint main() {\n    auto p1 = std::make_unique<int>(13);\n    auto p2 = std::move(p1);\n    std::cout << *p1;\n}",
    "question": "ما المشكلة بعد نقل ملكية unique_ptr؟",
    "options": [
      "بعد std::move تصبح p1 غالباً فارغة، و dereference لها غير آمن",
      "std::move ينسخ القيمة مرتين",
      "p2 لا يملك أي ذاكرة",
      "unique_ptr لا يدعم الطباعة"
    ],
    "answer": "بعد std::move تصبح p1 غالباً فارغة، و dereference لها غير آمن"
  },
  {
    "id": "daily_068",
    "code": "// Daily Debug #68\n#include <vector>\nvoid fill(std::vector<int> v) {\n    for (int &x : v) x = 14;\n}\nint main() {\n    std::vector<int> nums = {1,2,3};\n    fill(nums);\n    std::cout << nums[0];\n}",
    "question": "لماذا لا تتغير قيمة nums[0] الأصلية؟",
    "options": [
      "vector لا يمكن تمريره إلى دالة",
      "المرجع & داخل الحلقة ممنوع",
      "range-for لا يعمل مع vector",
      "تم تمرير vector بالنسخ، لذلك التعديل حدث على نسخة وليس على vector الأصلي"
    ],
    "answer": "تم تمرير vector بالنسخ، لذلك التعديل حدث على نسخة وليس على vector الأصلي"
  },
  {
    "id": "daily_069",
    "code": "// Daily Debug #69\n#include <vector>\nint main() {\n    std::vector<int> v = {1, 2, 3};\n    for (auto x : v) {\n        x = 11;\n    }\n    std::cout << v[0];\n}",
    "question": "ما سبب عدم تعديل عناصر v داخل range-for؟",
    "options": [
      "لا يمكن استخدام auto مع vector",
      "الحلقة تستخدم auto x بالنسخ، لذلك تعديل x لا يغير عناصر vector الأصلية",
      "يجب أن يكون vector ثابتاً const",
      "الفهرس v[0] غير صحيح"
    ],
    "answer": "الحلقة تستخدم auto x بالنسخ، لذلك تعديل x لا يغير عناصر vector الأصلية"
  },
  {
    "id": "daily_070",
    "code": "// Daily Debug #70\n#include <vector>\nint main() {\n    std::vector<int> v;\n    v.reserve(12);\n    v[0] = 12;\n}",
    "question": "لماذا v[0] غير آمنة بعد reserve؟",
    "options": [
      "reserve يحذف كل العناصر",
      "reserve يزيد السعة capacity فقط ولا يضيف عناصر، لذلك v[0] خارج الحجم الفعلي",
      "يجب استخدام capacity بدلاً من size",
      "vector لا يدعم الفهرسة"
    ],
    "answer": "reserve يزيد السعة capacity فقط ولا يضيف عناصر، لذلك v[0] خارج الحجم الفعلي"
  },
  {
    "id": "daily_071",
    "code": "// Daily Debug #71\n#include <cstring>\nint main() {\n    char a[] = \"cpp3\";\n    char b[] = \"cpp3\";\n    if (a == b) std::cout << \"same\";\n}",
    "question": "ما الخطأ المنطقي في مقارنة النصوص هنا؟",
    "options": [
      "char array لا يمكن أن يحتوي حروفاً",
      "المقارنة a == b تقارن العناوين وليس محتوى النص؛ يجب استخدام strcmp أو std::string",
      "يجب استخدام = بدل ==",
      "if لا يعمل مع النصوص"
    ],
    "answer": "المقارنة a == b تقارن العناوين وليس محتوى النص؛ يجب استخدام strcmp أو std::string"
  },
  {
    "id": "daily_072",
    "code": "// Daily Debug #72\nint main() {\n    int level;\n    std::cout << level;\n}",
    "question": "ما المشكلة في طباعة المتغير المحلي مباشرة؟",
    "options": [
      "cout يحتاج متغير const فقط",
      "لا يمكن تعريف متغير داخل main",
      "كل متغير int يبدأ تلقائياً من صفر دائماً",
      "المتغير المحلي غير مهيأ، وقراءة قيمته تسبب قيمة غير معروفة وسلوكاً غير محدد"
    ],
    "answer": "المتغير المحلي غير مهيأ، وقراءة قيمته تسبب قيمة غير معروفة وسلوكاً غير محدد"
  },
  {
    "id": "daily_073",
    "code": "// Daily Debug #73\nint main() {\n    int attempts = 0;\n    while (attempts = 6) {\n        std::cout << attempts;\n    }\n}",
    "question": "ما الخطأ المنطقي في شرط while؟",
    "options": [
      "يجب تعريف attempts كـ double",
      "تم استخدام الإسناد = داخل شرط while بدلاً من المقارنة == مما يجعل الشرط لا ينتهي",
      "while لا تقبل أرقاماً",
      "cout داخل while ممنوع"
    ],
    "answer": "تم استخدام الإسناد = داخل شرط while بدلاً من المقارنة == مما يجعل الشرط لا ينتهي"
  },
  {
    "id": "daily_074",
    "code": "// Daily Debug #74\nint main() {\n    int mode = 1;\n    switch (mode) {\n        case 1: std::cout << \"A3\";\n        case 2: std::cout << \"B3\"; break;\n    }\n}",
    "question": "لماذا قد يطبع البرنامج A ثم B؟",
    "options": [
      "switch يبدأ دائماً من آخر case",
      "نقصان break بعد case 1 يسبب Fall-through وطباعة أكثر من حالة",
      "case يجب أن يكون نصاً string",
      "لا يمكن استخدام break في switch"
    ],
    "answer": "نقصان break بعد case 1 يسبب Fall-through وطباعة أكثر من حالة"
  },
  {
    "id": "daily_075",
    "code": "// Daily Debug #75\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v = {1, 13, 13, 3};\n    std::remove(v.begin(), v.end(), 13);\n    std::cout << v.size();\n}",
    "question": "لماذا لا يتغير حجم vector بعد std::remove فقط؟",
    "options": [
      "vector لا يدعم remove",
      "std::remove لا يحذف فعلياً من vector؛ يجب استخدام erase مع remove",
      "std::remove يحذف كل العناصر دائماً",
      "size() يحسب السعة capacity"
    ],
    "answer": "std::remove لا يحذف فعلياً من vector؛ يجب استخدام erase مع remove"
  },
  {
    "id": "daily_076",
    "code": "// Daily Debug #76\nstruct User4 {\n    int id;\n    void read4() { std::cout << id; }\n} // Debug this line\n\nint main() {\n    User4 obj;\n    return 0;\n}",
    "question": "أين الخطأ البرمجي في تعريف User4؟",
    "options": [
      "يجب حذف كلمة struct",
      "لا يمكن تعريف دالة داخل struct",
      "نقصان الفاصلة المنقوطة (;) بعد إغلاق تعريف الـ struct أو class",
      "الدالة main يجب أن تكون void"
    ],
    "answer": "نقصان الفاصلة المنقوطة (;) بعد إغلاق تعريف الـ struct أو class"
  },
  {
    "id": "daily_077",
    "code": "// Daily Debug #77\nint main() {\n    int &ref;\n    int score = 14;\n    ref = score;\n    std::cout << ref;\n}",
    "question": "لماذا يفشل هذا الكود عند الترجمة؟",
    "options": [
      "لا يمكن طباعة Reference باستخدام cout",
      "يجب وضع ref داخل مؤشر",
      "المرجع Reference يجب تهيئته فور تعريفه ولا يجوز تركه بدون متغير يشير إليه",
      "المتغير يجب أن يكون float"
    ],
    "answer": "المرجع Reference يجب تهيئته فور تعريفه ولا يجوز تركه بدون متغير يشير إليه"
  },
  {
    "id": "daily_078",
    "code": "// Daily Debug #78\nint main() {\n    const int limit = 15;\n    int *p = &limit;\n    *p = 25;\n    std::cout << limit;\n}",
    "question": "ما سبب خطأ الـ const-correctness في هذا الكود؟",
    "options": [
      "المؤشرات لا تعمل مع int",
      "لا يمكن تعريف const داخل main",
      "cout لا يطبع الثوابت",
      "لا يمكن وضع عنوان متغير const داخل مؤشر عادي int*؛ يجب استخدام const int*"
    ],
    "answer": "لا يمكن وضع عنوان متغير const داخل مؤشر عادي int*؛ يجب استخدام const int*"
  },
  {
    "id": "daily_079",
    "code": "// Daily Debug #79\nint main() {\n    int *p = new int(16);\n    delete p;\n    std::cout << *p;\n}",
    "question": "ما المشكلة الخطيرة في آخر سطر؟",
    "options": [
      "new لا تعمل مع int",
      "يجب استخدام delete[] دائماً",
      "القيمة المطبوعة دائماً صفر",
      "استخدام المؤشر بعد delete يسبب Dangling Pointer وسلوكاً غير محدد"
    ],
    "answer": "استخدام المؤشر بعد delete يسبب Dangling Pointer وسلوكاً غير محدد"
  },
  {
    "id": "daily_080",
    "code": "// Daily Debug #80\nint main() {\n    int *values = new int[7];\n    // ...\n    delete values;\n}",
    "question": "ما الخطأ في تحرير الذاكرة هنا؟",
    "options": [
      "يجب عدم تحرير الذاكرة أبداً",
      "يجب استخدام free مع new[]",
      "المصفوفة المحجوزة بـ new[] يجب تحريرها باستخدام delete[] وليس delete",
      "delete للمتغيرات المفردة والمصفوفات نفس الشيء"
    ],
    "answer": "المصفوفة المحجوزة بـ new[] يجب تحريرها باستخدام delete[] وليس delete"
  },
  {
    "id": "daily_081",
    "code": "// Daily Debug #81\nint* update4() {\n    int number = 14;\n    return &number;\n}\n\nint main() {\n    int *p = update4();\n    std::cout << *p;\n}",
    "question": "لماذا يعتبر المؤشر الراجع من الدالة غير آمن؟",
    "options": [
      "الدالة ترجع عنوان متغير محلي يختفي بعد انتهاء الدالة",
      "لا يجوز للدوال إرجاع مؤشرات أبداً",
      "المشكلة في اسم الدالة فقط",
      "cout لا يطبع القيم القادمة من الدوال"
    ],
    "answer": "الدالة ترجع عنوان متغير محلي يختفي بعد انتهاء الدالة"
  },
  {
    "id": "daily_082",
    "code": "// Daily Debug #82\nint main() {\n    int arr[8] = {1, 2, 3, 4, 5};\n    std::cout << arr[8];\n}",
    "question": "ما الخطأ في الوصول إلى عنصر المصفوفة؟",
    "options": [
      "يجب وضع المصفوفة داخل class",
      "الفهرس المستخدم خارج حدود المصفوفة لأن آخر فهرس صحيح هو الحجم ناقص 1",
      "المصفوفات في C++ تبدأ من 1",
      "لا يمكن طباعة عناصر المصفوفة"
    ],
    "answer": "الفهرس المستخدم خارج حدود المصفوفة لأن آخر فهرس صحيح هو الحجم ناقص 1"
  },
  {
    "id": "daily_083",
    "code": "// Daily Debug #83\n#include <vector>\nint main() {\n    std::vector<int> v = {16, 17};\n    std::cout << v.at(7);\n}",
    "question": "ما الذي يحدث عند تنفيذ v.at(7) هنا؟",
    "options": [
      "سيتم حذف آخر عنصر",
      "الدالة at() تفحص الحدود وستسبب out_of_range عند طلب فهرس غير موجود",
      "ستطبع القيمة صفر دائماً",
      "سيتم إضافة عناصر تلقائياً إلى vector"
    ],
    "answer": "الدالة at() تفحص الحدود وستسبب out_of_range عند طلب فهرس غير موجود"
  },
  {
    "id": "daily_084",
    "code": "// Daily Debug #84\nint main() {\n    int *p = nullptr;\n    *p = 17;\n    std::cout << *p;\n}",
    "question": "ما سبب خطأ الـ Null Pointer في الكود؟",
    "options": [
      "المؤشر nullptr لا يشير إلى ذاكرة صالحة، وكتابة *p تسبب خطأ أثناء التشغيل",
      "يجب طباعة p بدل *p فقط",
      "المؤشرات لا تحتاج تهيئة",
      "nullptr يعني أن المؤشر يشير إلى صفر عادي"
    ],
    "answer": "المؤشر nullptr لا يشير إلى ذاكرة صالحة، وكتابة *p تسبب خطأ أثناء التشغيل"
  },
  {
    "id": "daily_085",
    "code": "// Daily Debug #85\nclass Base4 {\npublic:\n    ~Base4() { std::cout << \"Base\"; }\n};\nclass Derived4 : public Base4 {\npublic:\n    ~Derived4() { std::cout << \"Derived\"; }\n};\nint main() {\n    Base4 *p = new Derived4();\n    delete p;\n}",
    "question": "ما مشكلة التصميم عند حذف كائن Derived من خلال Base*؟",
    "options": [
      "Derived لا يجوز أن يحتوي destructor",
      "لا يمكن استخدام الوراثة في C++",
      "يجب حذف كلمة public",
      "يجب جعل destructor في Base افتراضياً virtual عند الحذف عبر مؤشر Base*"
    ],
    "answer": "يجب جعل destructor في Base افتراضياً virtual عند الحذف عبر مؤشر Base*"
  },
  {
    "id": "daily_086",
    "code": "// Daily Debug #86\nclass Player4 {\n    int secret = 15;\n};\nint main() {\n    Player4 obj;\n    std::cout << obj.secret;\n}",
    "question": "لماذا لا يمكن طباعة obj.secret؟",
    "options": [
      "الكائن obj لم يتم إنشاؤه",
      "أعضاء class تكون private افتراضياً، لذلك لا يمكن الوصول إلى secret من main",
      "cout لا يطبع أعضاء الكلاس",
      "int لا يمكن أن يكون داخل class"
    ],
    "answer": "أعضاء class تكون private افتراضياً، لذلك لا يمكن الوصول إلى secret من main"
  },
  {
    "id": "daily_087",
    "code": "// Daily Debug #87\nclass Logger4 {\npublic:\n    int id;\n    Logger4(int x) { id = x; }\n};\nint main() {\n    Logger4 obj;\n}",
    "question": "ما سبب فشل إنشاء الكائن obj؟",
    "options": [
      "لا يوجد constructor افتراضي بدون معاملات، لذلك إنشاء obj بدون قيمة يفشل",
      "يجب أن يكون id من نوع string",
      "لا يمكن للكلاس أن يحتوي constructor",
      "يجب حذف public"
    ],
    "answer": "لا يوجد constructor افتراضي بدون معاملات، لذلك إنشاء obj بدون قيمة يفشل"
  },
  {
    "id": "daily_088",
    "code": "// Daily Debug #88\nclass Sensor4 {\n    const int id;\npublic:\n    Sensor4(int x) { id = x; }\n};",
    "question": "ما الخطأ في تهيئة العضو const id؟",
    "options": [
      "يجب أن يكون constructor من نوع void",
      "لا يمكن استقبال int في constructor",
      "عضو const يجب تهيئته في initializer list وليس داخل جسم الـ constructor",
      "لا يجوز وجود const داخل class"
    ],
    "answer": "عضو const يجب تهيئته في initializer list وليس داخل جسم الـ constructor"
  },
  {
    "id": "daily_089",
    "code": "// Daily Debug #89\nclass Payment4 {\npublic:\n    static void update4() {\n        std::cout << this;\n    }\n};",
    "question": "لماذا استخدام this داخل static function خطأ؟",
    "options": [
      "لا يمكن استخدام this داخل دالة static لأنها لا تعمل على كائن محدد",
      "this يستخدم فقط داخل main",
      "static function يجب أن ترجع int",
      "cout لا يطبع مؤشرات"
    ],
    "answer": "لا يمكن استخدام this داخل دالة static لأنها لا تعمل على كائن محدد"
  },
  {
    "id": "daily_090",
    "code": "// Daily Debug #90\nclass Base4 {\npublic:\n    void calculate4() { }\n};\nclass Derived4 : public Base4 {\npublic:\n    void calculate4() override { }\n};",
    "question": "ما سبب خطأ override في الكود؟",
    "options": [
      "استخدام override يفشل لأن الدالة في Base ليست virtual",
      "الدالة يجب أن تكون private",
      "لا يجوز استخدام الوراثة مع الدوال",
      "اسم Derived محجوز"
    ],
    "answer": "استخدام override يفشل لأن الدالة في Base ليست virtual"
  },
  {
    "id": "daily_091",
    "code": "// Daily Debug #91\n#include <memory>\nint main() {\n    std::unique_ptr<int> p1 = std::make_unique<int>(16);\n    std::unique_ptr<int> p2 = p1;\n}",
    "question": "لماذا لا يمكن تنفيذ p2 = p1؟",
    "options": [
      "make_unique ترجع قيمة عادية وليست مؤشر",
      "unique_ptr لا يخزن int",
      "unique_ptr لا يمكن نسخه لأنه يملك الذاكرة بشكل حصري؛ يجب استخدام std::move لنقل الملكية",
      "يجب استخدام shared_ptr دائماً"
    ],
    "answer": "unique_ptr لا يمكن نسخه لأنه يملك الذاكرة بشكل حصري؛ يجب استخدام std::move لنقل الملكية"
  },
  {
    "id": "daily_092",
    "code": "// Daily Debug #92\n#include <memory>\nint main() {\n    auto p1 = std::make_unique<int>(17);\n    auto p2 = std::move(p1);\n    std::cout << *p1;\n}",
    "question": "ما المشكلة بعد نقل ملكية unique_ptr؟",
    "options": [
      "unique_ptr لا يدعم الطباعة",
      "std::move ينسخ القيمة مرتين",
      "بعد std::move تصبح p1 غالباً فارغة، و dereference لها غير آمن",
      "p2 لا يملك أي ذاكرة"
    ],
    "answer": "بعد std::move تصبح p1 غالباً فارغة، و dereference لها غير آمن"
  },
  {
    "id": "daily_093",
    "code": "// Daily Debug #93\n#include <vector>\nvoid fill(std::vector<int> v) {\n    for (int &x : v) x = 14;\n}\nint main() {\n    std::vector<int> nums = {1,2,3};\n    fill(nums);\n    std::cout << nums[0];\n}",
    "question": "لماذا لا تتغير قيمة nums[0] الأصلية؟",
    "options": [
      "المرجع & داخل الحلقة ممنوع",
      "تم تمرير vector بالنسخ، لذلك التعديل حدث على نسخة وليس على vector الأصلي",
      "range-for لا يعمل مع vector",
      "vector لا يمكن تمريره إلى دالة"
    ],
    "answer": "تم تمرير vector بالنسخ، لذلك التعديل حدث على نسخة وليس على vector الأصلي"
  },
  {
    "id": "daily_094",
    "code": "// Daily Debug #94\n#include <vector>\nint main() {\n    std::vector<int> v = {1, 2, 3};\n    for (auto x : v) {\n        x = 15;\n    }\n    std::cout << v[0];\n}",
    "question": "ما سبب عدم تعديل عناصر v داخل range-for؟",
    "options": [
      "الحلقة تستخدم auto x بالنسخ، لذلك تعديل x لا يغير عناصر vector الأصلية",
      "يجب أن يكون vector ثابتاً const",
      "الفهرس v[0] غير صحيح",
      "لا يمكن استخدام auto مع vector"
    ],
    "answer": "الحلقة تستخدم auto x بالنسخ، لذلك تعديل x لا يغير عناصر vector الأصلية"
  },
  {
    "id": "daily_095",
    "code": "// Daily Debug #95\n#include <vector>\nint main() {\n    std::vector<int> v;\n    v.reserve(16);\n    v[0] = 16;\n}",
    "question": "لماذا v[0] غير آمنة بعد reserve؟",
    "options": [
      "reserve يزيد السعة capacity فقط ولا يضيف عناصر، لذلك v[0] خارج الحجم الفعلي",
      "reserve يحذف كل العناصر",
      "يجب استخدام capacity بدلاً من size",
      "vector لا يدعم الفهرسة"
    ],
    "answer": "reserve يزيد السعة capacity فقط ولا يضيف عناصر، لذلك v[0] خارج الحجم الفعلي"
  },
  {
    "id": "daily_096",
    "code": "// Daily Debug #96\n#include <cstring>\nint main() {\n    char a[] = \"cpp4\";\n    char b[] = \"cpp4\";\n    if (a == b) std::cout << \"same\";\n}",
    "question": "ما الخطأ المنطقي في مقارنة النصوص هنا؟",
    "options": [
      "يجب استخدام = بدل ==",
      "if لا يعمل مع النصوص",
      "المقارنة a == b تقارن العناوين وليس محتوى النص؛ يجب استخدام strcmp أو std::string",
      "char array لا يمكن أن يحتوي حروفاً"
    ],
    "answer": "المقارنة a == b تقارن العناوين وليس محتوى النص؛ يجب استخدام strcmp أو std::string"
  },
  {
    "id": "daily_097",
    "code": "// Daily Debug #97\nint main() {\n    int number;\n    std::cout << number;\n}",
    "question": "ما المشكلة في طباعة المتغير المحلي مباشرة؟",
    "options": [
      "لا يمكن تعريف متغير داخل main",
      "كل متغير int يبدأ تلقائياً من صفر دائماً",
      "المتغير المحلي غير مهيأ، وقراءة قيمته تسبب قيمة غير معروفة وسلوكاً غير محدد",
      "cout يحتاج متغير const فقط"
    ],
    "answer": "المتغير المحلي غير مهيأ، وقراءة قيمته تسبب قيمة غير معروفة وسلوكاً غير محدد"
  },
  {
    "id": "daily_098",
    "code": "// Daily Debug #98\nint main() {\n    int attempts = 0;\n    while (attempts = 2) {\n        std::cout << attempts;\n    }\n}",
    "question": "ما الخطأ المنطقي في شرط while؟",
    "options": [
      "يجب تعريف attempts كـ double",
      "while لا تقبل أرقاماً",
      "cout داخل while ممنوع",
      "تم استخدام الإسناد = داخل شرط while بدلاً من المقارنة == مما يجعل الشرط لا ينتهي"
    ],
    "answer": "تم استخدام الإسناد = داخل شرط while بدلاً من المقارنة == مما يجعل الشرط لا ينتهي"
  },
  {
    "id": "daily_099",
    "code": "// Daily Debug #99\nint main() {\n    int mode = 1;\n    switch (mode) {\n        case 1: std::cout << \"A4\";\n        case 2: std::cout << \"B4\"; break;\n    }\n}",
    "question": "لماذا قد يطبع البرنامج A ثم B؟",
    "options": [
      "نقصان break بعد case 1 يسبب Fall-through وطباعة أكثر من حالة",
      "لا يمكن استخدام break في switch",
      "case يجب أن يكون نصاً string",
      "switch يبدأ دائماً من آخر case"
    ],
    "answer": "نقصان break بعد case 1 يسبب Fall-through وطباعة أكثر من حالة"
  },
  {
    "id": "daily_100",
    "code": "// Daily Debug #100\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v = {1, 17, 17, 3};\n    std::remove(v.begin(), v.end(), 17);\n    std::cout << v.size();\n}",
    "question": "لماذا لا يتغير حجم vector بعد std::remove فقط؟",
    "options": [
      "std::remove يحذف كل العناصر دائماً",
      "vector لا يدعم remove",
      "std::remove لا يحذف فعلياً من vector؛ يجب استخدام erase مع remove",
      "size() يحسب السعة capacity"
    ],
    "answer": "std::remove لا يحذف فعلياً من vector؛ يجب استخدام erase مع remove"
  }
];

// Helper to shuffle arrays
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Programmatic Question Generator (Builds 100 unique questions per level on the fly)
function generateQuestions(level, count = 100) {
  const generated = [];
  
  // Random pool variables
  const vars = ['x', 'y', 'z', 'a', 'b', 'c', 'val', 'num', 'score', 'count', 'data', 'result'];
  const funcs = ['calculate', 'process', 'compute', 'check', 'update', 'evaluate', 'solve', 'run'];
  const classes = ['NetworkSocket', 'DatabaseConnection', 'CpuCore', 'MemoryBlock', 'ThreadWorker', 'FileStream', 'TaskScheduler', 'CacheManager'];

  for (let i = 1; i <= count; i++) {
    const qId = `${level}_gen_${i}`;
    let code = '';
    let question = '';
    let options = [];
    let answer = '';

    // Modulo templates to create unique variations
    const templateIndex = i % 10; 

    if (level === 'beginner') {
      switch (templateIndex) {
        case 0: { // Loop accumulation
          const v = vars[i % vars.length];
          const limit = 3 + (i % 6); // 3 to 8
          const step = 1 + (i % 3);   // 1 to 3
          let sum = 0;
          for (let k = 0; k < limit; k += step) {
            sum += k;
          }
          code = `int sum = 0;\nfor (int ${v} = 0; ${v} < ${limit}; ${v} += ${step}) {\n    sum += ${v};\n}\nstd::cout << sum;`;
          question = `ما هي القيمة المطبوعة لـ sum بعد انتهاء حلقة التكرار (Loop)؟`;
          answer = sum.toString();
          options = [answer, (sum + 2).toString(), (sum + limit).toString(), "0"];
          break;
        }
        case 1: { // Modulo / Division integer behavior
          const v1 = 10 + (i % 20); // 10 to 29
          const v2 = 3 + (i % 5);   // 3 to 7
          const isDiv = i % 2 === 0;
          const ansVal = isDiv ? Math.floor(v1 / v2) : (v1 % v2);
          code = `int a = ${v1};\nint b = ${v2};\nstd::cout << ${isDiv ? 'a / b' : 'a % b'};`;
          question = `ما هو الناتج المطبوع من هذه العملية الحسابية الصحيحة (Integer Operations)؟`;
          answer = ansVal.toString();
          options = [answer, (ansVal + 1).toString(), (v1 / v2).toFixed(1), "0"];
          break;
        }
        case 2: { // Prefix/Postfix increments
          const startVal = 2 + (i % 6); // 2 to 7
          const isPost = i % 2 === 0;
          const ansA = isPost ? (startVal + 1) : (startVal + 1);
          const ansB = isPost ? startVal : (startVal + 1);
          code = `int a = ${startVal};\nint b = ${isPost ? 'a++' : '++a'};\nstd::cout << a << " " << b;`;
          question = `ما هي مخرجات طباعة قيمة a و b على التوالي؟`;
          answer = `${ansA} ${ansB}`;
          options = [answer, `${startVal} ${startVal}`, `${startVal + 1} ${startVal + 1}`, `${startVal} ${startVal + 1}`];
          break;
        }
        case 3: { // Array bounds tracking
          const size = 7;
          const targetIndex = 5 + (i % 4); // sometimes valid, sometimes out of bounds
          code = `int arr[${size}] = {1, 2, 3, 4, 5, 6, 7};\nstd::cout << arr[${targetIndex}];`;
          question = `إذا كانت المصفوفة بحجم ${size}، ما نتيجة محاولة طباعة العنصر في الفهرس (Index) رقم ${targetIndex}؟`;
          if (targetIndex >= size) {
            answer = "سلوك غير محدد (Undefined Behavior) / خطأ ذاكرة";
            options = ["1", "0", answer, "خطأ ترجمة مباشر"];
          } else {
            answer = (targetIndex + 1).toString();
            options = [answer, "0", "سلوك غير محدد (Undefined Behavior)", "خطأ ترجمة"];
          }
          break;
        }
        case 4: { // Block Scopes
          const v = vars[i % vars.length];
          const valOuter = 20 + (i % 30);
          const valInner = 5 + (i % 10);
          code = `int ${v} = ${valOuter};\n{\n    int ${v} = ${valInner};\n}\nstd::cout << ${v};`;
          question = `ما القيمة التي ستتم طباعتها لـ ${v} بعد الخروج من النطاق الداخلي (Block Scope)؟`;
          answer = valOuter.toString();
          options = [answer, valInner.toString(), (valOuter + valInner).toString(), "خطأ ترجمة لتكرار التعريف"];
          break;
        }
        case 5: { // Ternary operator
          const val1 = 5 + (i % 10);
          const val2 = 12 + (i % 10);
          code = `int x = ${val1};\nint y = ${val2};\nint z = (x > y) ? (x - y) : (y - x);\nstd::cout << z;`;
          question = `ما هو ناتج طباعة قيمة z بناءً على العامل الشرطي الثلاثي (Ternary Operator)؟`;
          answer = Math.abs(val1 - val2).toString();
          options = [answer, (val1 + val2).toString(), val1.toString(), val2.toString()];
          break;
        }
        case 6: { // Logical evaluation
          const bool1 = (i % 2 === 0);
          const bool2 = (i % 3 === 0);
          const ansVal = (bool1 || bool2) ? 1 : 0;
          code = `bool a = ${bool1};\nbool b = ${bool2};\nstd::cout << (a || b);`;
          question = `ماذا سيطبع البرنامج كناتج للعملية المنطقية (Boolean Logic)؟`;
          answer = ansVal.toString();
          options = [answer, ansVal === 1 ? "0" : "1", "true", "false"];
          break;
        }
        case 7: { // While loop countdown
          let start = 3 + (i % 4); // 3 to 6
          let countLoop = 0;
          let temp = start;
          while (temp > 0) {
            countLoop++;
            temp--;
          }
          code = `int counter = ${start};\nint runs = 0;\nwhile (counter > 0) {\n    runs++;\n    counter--;\n}\nstd::cout << runs;`;
          question = `كم عدد مرات تكرار حلقة while المطبوعة في المتغير runs؟`;
          answer = countLoop.toString();
          options = [answer, (countLoop + 1).toString(), (countLoop - 1).toString(), "0"];
          break;
        }
        case 8: { // Character offsets
          const charCode = 65 + (i % 15); // A is 65
          const offset = 1 + (i % 5);
          const expectedChar = String.fromCharCode(charCode + offset);
          code = `char c = '${String.fromCharCode(charCode)}';\nc = c + ${offset};\nstd::cout << c;`;
          question = `ما هو الحرف الذي سيتم طباعته على الشاشة؟`;
          answer = expectedChar;
          options = [answer, String.fromCharCode(charCode), String.fromCharCode(charCode - offset), "خطأ في نوع البيانات"];
          break;
        }
        default: { // Function parameter copy
          const multiplier = 2 + (i % 4);
          const val = 4 + (i % 10);
          code = `void doubleVal(int x) {\n    x = x * ${multiplier};\n}\nint main() {\n    int a = ${val};\n    doubleVal(a);\n    std::cout << a;\n}`;
          question = `بما أن الدالة تستقبل بالنسخ (Pass by Value)، ما هي القيمة النهائية المطبوعة للمتغير a؟`;
          answer = val.toString();
          options = [answer, (val * multiplier).toString(), "0", "خطأ في استدعاء الدالة"];
          break;
        }
      }
    } 
    else if (level === 'intermediate') {
      switch (templateIndex) {
        case 0: { // Pointer arithmetic assignment
          const startVal = 20 + (i % 30);
          const newVal = 5 + (i % 10);
          code = `int x = ${startVal};\nint *p = &x;\n*p = ${newVal};\nstd::cout << x;`;
          question = `ما هي القيمة النهائية المطبوعة للمتغير x بعد استخدام المؤشر؟`;
          answer = newVal.toString();
          options = [answer, startVal.toString(), "عنوان ذاكرة (Address)", "0"];
          break;
        }
        case 1: { // Reference changes
          const startVal = 10 + (i % 20);
          const addVal = 5 + (i % 10);
          code = `int x = ${startVal};\nint &ref = x;\nref += ${addVal};\nstd::cout << x;`;
          question = `بما أن ref هي مرجع (Reference) لـ x، ما هي القيمة المطبوعة لـ x؟`;
          answer = (startVal + addVal).toString();
          options = [answer, startVal.toString(), addVal.toString(), "خطأ ترجمة"];
          break;
        }
        case 2: { // Class defaults vs custom constructor
          const val = 100 + (i % 50);
          const clName = classes[i % classes.length];
          code = `class ${clName} {\npublic:\n    int id = 0;\n    ${clName}(int val) { id = val; }\n};\nint main() {\n    ${clName} obj(${val});\n    std::cout << obj.id;\n}`;
          question = `ما هي قيمة المعرف id المطبوعة بعد إنشاء كائن من الكلاس ${clName}؟`;
          answer = val.toString();
          options = [answer, "0", "خطأ ترجمة لعدم وجود منشئ افتراضي", "قيمة عشوائية"];
          break;
        }
        case 3: { // Pointer address comparison
          code = `int x = 10;\nint y = 10;\nint *p1 = &x;\nint *p2 = &y;\nstd::cout << (p1 == p2);`;
          question = `ما هي مخرجات طباعة مقارنة المؤشرين p1 و p2؟`;
          answer = "0"; // addresses are different, so comparison returns false (0)
          options = [answer, "1", "true", "خطأ ترجمة"];
          break;
        }
        case 4: { // Constructor invocation orders
          code = `class A { public: A() { std::cout << "1"; } };\nclass B : public A { public: B() { std::cout << "2"; } };\nint main() { B b; }`;
          question = `عند إنشاء كائن من الفئة B الوارثة من A، ما هو الترتيب الصحيح المطبوع للمنشئات؟`;
          answer = "12";
          options = [answer, "21", "2", "1"];
          break;
        }
        case 5: { // Dynamic memory delete syntax
          code = `int *ptr = new int[5];\n// code...\ndelete[] ptr;`;
          question = `ما مدى صحة استخدام delete[] ptr في تحرير الذاكرة هنا؟`;
          answer = "صحيح، لأن ptr مصفوفة محجوزة ديناميكياً بـ new[]";
          options = [
            answer,
            "خاطئ، يجب كتابة delete ptr فقط",
            "خاطئ، يجب كتاب& delete[5] ptr",
            "خاطئ، يتم مسحها تلقائياً بدون حاجة للحذف"
          ];
          break;
        }
        case 6: { // Struct sizes and defaults
          const sName = "NodeConfig";
          code = `struct ${sName} {\n    int active = 1;\n    char mode = 'A';\n};\nint main() {\n    ${sName} config;\n    std::cout << config.active;\n}`;
          question = `ما هي القيمة المطبوعة للمتغير active في الـ struct ${sName}؟`;
          answer = "1";
          options = [answer, "0", "'A'", "خطأ لأن struct لا يدعم القيم الافتراضية"];
          break;
        }
        case 7: { // Function Pass by Reference
          const startVal = 5;
          const multiply = 3 + (i % 3);
          code = `void scale(int &n) {\n    n *= ${multiply};\n}\nint main() {\n    int val = ${startVal};\n    scale(val);\n    std::cout << val;\n}`;
          question = `بما أن المعامل ممرر بالمرجع (Pass by Reference)، ما قيمة val المطبوعة؟`;
          answer = (startVal * multiply).toString();
          options = [answer, startVal.toString(), "0", "خطأ ترجمة"];
          break;
        }
        case 8: { // Memory leak indicator
          code = `void leak() {\n    int *data = new int(100);\n}\nint main() {\n    leak();\n}`;
          question = `ما هو العيب التقني في دالة leak() السابقة؟`;
          answer = "تسريب ذاكرة (Memory Leak) لعدم تحرير المؤشر data بـ delete قبل خروج الدالة";
          options = [
            "خطأ ترجمة مباشر",
            answer,
            "سقوط البرنامج فوراً (Crash)",
            "لا مشكلة، C++ تقوم بتحرير الذاكرة تلقائياً مثل Java"
          ];
          break;
        }
        default: { // Copy Constructor call
          code = `class Copyable {\npublic:\n    Copyable() {}\n    Copyable(const Copyable &c) { std::cout << "C"; }\n};\nint main() {\n    Copyable c1;\n    Copyable c2 = c1;\n}`;
          question = `ما المخرجات المطبوعة عند تعريف الكائن c2 بنسخ c1؟`;
          answer = "C";
          options = [answer, "0", "فراغ (لا يطبع شيء)", "خطأ ترجمة"];
          break;
        }
      }
    } 
    else { // Advanced level
      switch (templateIndex) {
        case 0: { // Smart Pointer unique_ptr move semantics
          const val = 10 + (i % 90);
          code = `#include <memory>\n#include <iostream>\nint main() {\n    std::unique_ptr<int> u1 = std::make_unique<int>(${val});\n    std::unique_ptr<int> u2 = std::move(u1);\n    if (u1 == nullptr) {\n        std::cout << "0";\n    } else {\n        std::cout << *u1;\n    }\n}`;
          question = `بعد استخدام std::move لنقل ملكية u1 إلى u2، ما هي القيمة المطبوعة لـ u1؟`;
          answer = "0";
          options = [answer, val.toString(), "خطأ ترجمة بسبب استخدام move", "عنوان المؤشر الذكي"];
          break;
        }
        case 1: { // Virtual functions override output
          const clName = classes[i % classes.length];
          code = `class Base {\npublic:\n    virtual void run() { std::cout << "B"; }\n};\nclass Derived : public Base {\npublic:\n    void run() override { std::cout << "D"; }\n};\nint main() {\n    Base *ptr = new Derived();\n    ptr->run();\n    delete ptr;\n}`;
          question = `مع وجود الكلمة المفتاحية virtual، ما هي القيمة المطبوعة عند استدعاء ptr->run()؟`;
          answer = "D";
          options = [answer, "B", "BD", "خطأ ترجمة"];
          break;
        }
        case 2: { // Non-virtual Base destructor leak danger
          code = `class Base {\npublic:\n    ~Base() { std::cout << "B"; }\n};\nclass Derived : public Base {\npublic:\n    ~Derived() { std::cout << "D"; }\n};\nint main() {\n    Base *ptr = new Derived();\n    delete ptr;\n}`;
          question = `ما الذي ستتم طباعته عند حذف المؤشر ptr؟ ولماذا يعتبر هذا الكود خطيراً؟`;
          answer = "يطبع B فقط، لعدم وجود مدمر افتراضي (virtual destructor) مما يمنع استدعاء مدمر Derived وتسريب ذاكرته";
          options = [
            "يطبع D ثم B بشكل طبيعي وآمن",
            answer,
            "يطبع D فقط",
            "سقوط البرنامج مباشرة أثناء التشغيل"
          ];
          break;
        }
        case 3: { // Operator overloading arithmetic flip
          const v1 = 10;
          const v2 = 5;
          code = `class Vector {\n    int val;\npublic:\n    Vector(int v) : val(v) {}\n    Vector operator+(const Vector &o) {\n        return Vector(this->val - o.val);\n    }\n    int get() { return val; }\n};\nint main() {\n    Vector a(${v1}), b(${v2});\n    Vector c = a + b;\n    std::cout << c.get();\n}`;
          question = `بناءً على تحميل عامل الجمع (+) الموضح، ما قيمة c.get() الناتجة؟`;
          answer = (v1 - v2).toString();
          options = [answer, (v1 + v2).toString(), (v1 * v2).toString(), "خطأ ترجمة"];
          break;
        }
        case 4: { // Template specialization priority
          code = `template <typename T>\nvoid printType(T val) { std::cout << "1"; }\n\ntemplate <>\nvoid printType(int val) { std::cout << "2"; }\n\nint main() {\n    printType(5.5);\n}`;
          question = `عند استدعاء printType(5.5) بمُعامل من نوع double، أي نسخة سيتم تنفيذها وطباعتها؟`;
          answer = "1"; // executes the general template, specialized template only triggers for int
          options = [answer, "2", "12", "خطأ في التحديد"];
          break;
        }
        case 5: { // Pure virtual compiler block
          code = `class Device {\n    virtual void boot() = 0;\n};\nint main() {\n    Device dev;\n}`;
          question = `ما الخطأ الأساسي في محاولة إنشاء الكائن dev داخل main؟`;
          answer = "لا يمكن إنشاء كائن من كلاس مجرد (Abstract Class) يحتوي على دالة نقية virtual = 0";
          options = [
            "يجب تشغيل الدالة boot أولاً",
            answer,
            "الخطأ في اسم الكلاس",
            "لا توجد أخطاء، الكود سليم"
          ];
          break;
        }
        case 6: { // Vector iterator invalidation
          code = `#include <vector>\nint main() {\n    std::vector<int> v = {10, 20};\n    auto it = v.begin();\n    v.push_back(30); // dynamic growth\n    std::cout << *it;\n}`;
          question = `لماذا يعتبر قراءة *it بعد push_back خطراً في C++؟`;
          answer = "إبطال المؤشر (Iterator Invalidation) لاحتمال نقل الذاكرة لموقع جديد عند نمو المصفوفة";
          options = [
            "لأن المصفوفة تحذف العناصر تلقائياً",
            answer,
            "خطأ ترجمة بسبب التداخل",
            "لا خطورة والمؤشر يظل محدثاً تلقائياً"
          ];
          break;
        }
        case 7: { // Multiple inheritance diamond problem virtual keyword
          code = `class A {};\nclass B : public virtual A {};\nclass C : public virtual A {};\nclass D : public B, public C {};`;
          question = `ما فائدة الكلمة المفتاحية virtual عند الوراثة في B و C لحل مشكلة الماسة (Diamond Problem)؟`;
          answer = "تضمن وجود نسخة واحدة فقط من الكلاس الأساسي A داخل الكائن النهائي D لتجنب التكرار والغموض";
          options = [
            answer,
            "تمنع الوراثة من الفئة D",
            "تسرع وقت الترجمة فقط",
            "تجعل الفئة A مجردة تلقائياً"
          ];
          break;
        }
        case 8: { // Lambda captures mutable keyword
          code = `int x = 10;\nauto lambda = [x]() mutable {\n    x += 5;\n};\nlambda();\nstd::cout << x;`;
          question = `ما هي مخرجات طباعة قيمة x في main بعد استدعاء lambda المعلمة بـ mutable؟`;
          answer = "10"; // lambda captures by value, so local changes in lambda don't affect outer x
          options = [answer, "15", "5", "خطأ ترجمة لعدم قدرة lambda على تعديل x"];
          break;
        }
        default: { // std::shared_ptr count values
          code = `#include <memory>\n#include <iostream>\nint main() {\n    auto s1 = std::make_shared<int>(5);\n    auto s2 = s1;\n    std::cout << s1.use_count();\n}`;
          question = `ما قيمة العداد use_count() المطبوعة للمؤشر الذكي المشترك s1؟`;
          answer = "2";
          options = [answer, "1", "0", "خطأ ترجمة"];
          break;
        }
      }
    }

    // Shuffle the options before inserting, ensuring the answer is one of them
    if (!options.includes(answer)) {
      options[0] = answer;
    }
    options = shuffleArray(options);

    generated.push({
      id: qId,
      code: code,
      question: question,
      options: options,
      answer: answer
    });
  }
  
  return generated;
}





// Intermediate now stays in beginner-style topics, but with harder traces and mixed logic.
function generateBeginnerHardQuestions(count = 200) {
  const generated = [];
  const vars = ['x', 'y', 'z', 'a', 'b', 'score', 'total', 'num', 'data', 'value'];

  for (let i = 1; i <= count; i++) {
    const qId = `intermediate_beginner_hard_${String(i).padStart(3, '0')}`;
    let code = '';
    let question = '';
    let options = [];
    let answer = '';
    const templateIndex = i % 10;

    switch (templateIndex) {
      case 0: { // nested loop / accumulation
        const outer = 2 + (i % 4);
        const inner = 2 + ((i * 3) % 5);
        let sum = 0;
        for (let a = 1; a <= outer; a++) {
          for (let b = 0; b < inner; b += 2) sum += a + b;
        }
        code = `int sum = 0;\nfor (int i = 1; i <= ${outer}; i++) {\n    for (int j = 0; j < ${inner}; j += 2) {\n        sum += i + j;\n    }\n}\nstd::cout << sum;`;
        question = 'ما القيمة المطبوعة بعد تنفيذ الحلقات المتداخلة؟';
        answer = String(sum);
        options = [answer, String(sum + outer), String(sum - inner), String(outer * inner)];
        break;
      }
      case 1: { // mixed integer arithmetic
        const a = 20 + ((i * 7) % 50);
        const b = 3 + (i % 6);
        const c = 2 + ((i * 5) % 7);
        const out = Math.floor(a / b) + (a % c);
        code = `int a = ${a};\nint b = ${b};\nint c = ${c};\nstd::cout << (a / b) + (a % c);`;
        question = 'ما الناتج بعد حساب القسمة الصحيحة وباقي القسمة؟';
        answer = String(out);
        options = [answer, String(out + 1), String(Math.floor(a / b)), String(a % c)];
        break;
      }
      case 2: { // postfix and prefix combined
        const start = 3 + ((i * 2) % 9);
        let a = start;
        const b = a++ + ++a;
        const out = `${a} ${b}`;
        code = `int a = ${start};\nint b = a++ + ++a;\nstd::cout << a << " " << b;`;
        question = 'ما مخرجات a و b بعد استخدام postfix و prefix معاً؟';
        answer = out;
        options = [answer, `${start + 1} ${start * 2}`, `${start + 2} ${start + start + 1}`, `${start} ${start + 1}`];
        break;
      }
      case 3: { // arrays valid index with formula
        const size = 6;
        const idx = (i * 3) % size;
        const base = 2 + (i % 5);
        const arr = Array.from({length: size}, (_, k) => base + k * 2);
        const out = arr[idx];
        code = `int arr[6] = {${arr.join(', ')}};\nint index = (${i} * 3) % 6;\nstd::cout << arr[index];`;
        question = 'ما قيمة العنصر المطبوعة من المصفوفة؟';
        answer = String(out);
        options = [answer, String(idx), String(arr[0]), 'سلوك غير محدد'];
        break;
      }
      case 4: { // scope with modification
        const v = vars[i % vars.length];
        const outer = 10 + ((i * 4) % 40);
        const inner = 1 + ((i * 5) % 12);
        const add = 2 + (i % 6);
        const out = outer + add;
        code = `int ${v} = ${outer};\n{\n    int ${v} = ${inner};\n    ${v} += 100;\n}\n${v} += ${add};\nstd::cout << ${v};`;
        question = 'ما القيمة المطبوعة بعد الخروج من النطاق الداخلي؟';
        answer = String(out);
        options = [answer, String(inner + 100 + add), String(outer), 'خطأ ترجمة'];
        break;
      }
      case 5: { // ternary with nested condition
        const x = 5 + ((i * 3) % 20);
        const y = 8 + ((i * 5) % 24);
        const out = (x % 2 === 0) ? (x + y) : Math.abs(y - x);
        code = `int x = ${x};\nint y = ${y};\nint z = (x % 2 == 0) ? (x + y) : (y - x);\nstd::cout << z;`;
        question = 'ما قيمة z بعد تنفيذ العامل الشرطي؟';
        answer = String(out);
        options = [answer, String(x + y), String(y - x), String(x % 2)];
        break;
      }
      case 6: { // boolean logic
        const a = i % 2 === 0;
        const b = i % 3 === 0;
        const c = i % 5 === 0;
        const out = ((a && !b) || c) ? 1 : 0;
        code = `bool a = ${a};\nbool b = ${b};\nbool c = ${c};\nstd::cout << ((a && !b) || c);`;
        question = 'ما الناتج المنطقي المطبوع؟';
        answer = String(out);
        options = [answer, out ? '0' : '1', 'true', 'false'];
        break;
      }
      case 7: { // while loop with decrement by 2
        const start = 8 + (i % 11);
        let x = start;
        let runs = 0;
        while (x > 1) { runs++; x -= 2; }
        code = `int x = ${start};\nint runs = 0;\nwhile (x > 1) {\n    runs++;\n    x -= 2;\n}\nstd::cout << runs;`;
        question = 'كم مرة ستعمل حلقة while؟';
        answer = String(runs);
        options = [answer, String(runs + 1), String(Math.floor(start / 2)), '0'];
        break;
      }
      case 8: { // char comparison and offset
        const ch = String.fromCharCode(65 + (i % 12));
        const offset = 2 + (i % 4);
        const out = String.fromCharCode(ch.charCodeAt(0) + offset);
        code = `char c = '${ch}';\nif (c < 'M') {\n    c = c + ${offset};\n}\nstd::cout << c;`;
        question = 'ما الحرف الذي سيطبع؟';
        answer = out;
        options = [answer, ch, String.fromCharCode(ch.charCodeAt(0) + 1), 'خطأ ترجمة'];
        break;
      }
      default: { // function pass-by-value with return
        const val = 4 + (i % 15);
        const add = 2 + ((i * 2) % 8);
        const out = val + add;
        code = `int update(int x) {\n    x += ${add};\n    return x;\n}\nint main() {\n    int a = ${val};\n    a = update(a);\n    std::cout << a;\n}`;
        question = 'ما القيمة النهائية للمتغير a بعد استدعاء الدالة؟';
        answer = String(out);
        options = [answer, String(val), String(add), 'خطأ في الاستدعاء'];
        break;
      }
    }

    if (!options.includes(answer)) options[0] = answer;
    generated.push({ id: qId, code, question, options: shuffleArray(options), answer });
  }

  return generated;
}


// Beginner true/false daily challenge bank (100 items). The app rotates one new item each day.
function generateDailyTrueFalseQuestions(count = 100) {
  const generated = [];
  for (let i = 1; i <= count; i++) {
    const type = i % 10;
    let code = '';
    let printed = '';
    let claimed = '';
    let isTrue = true;

    switch (type) {
      case 0: {
        const a = 8 + (i % 12);
        const b = 2 + (i % 4);
        printed = String(Math.floor(a / b));
        claimed = (i % 2 === 0) ? printed : String(Number(printed) + 1);
        code = `int a = ${a};\nint b = ${b};\nstd::cout << a / b;`;
        break;
      }
      case 1: {
        const a = 10 + (i % 20);
        const b = 3 + (i % 5);
        printed = String(a % b);
        claimed = (i % 3 === 0) ? String(Number(printed) + 2) : printed;
        code = `int a = ${a};\nint b = ${b};\nstd::cout << a % b;`;
        break;
      }
      case 2: {
        const limit = 3 + (i % 5);
        let sum = 0;
        for (let k = 0; k < limit; k++) sum += k;
        printed = String(sum);
        claimed = (i % 2 === 0) ? printed : String(sum + limit);
        code = `int sum = 0;\nfor (int i = 0; i < ${limit}; i++) {\n    sum += i;\n}\nstd::cout << sum;`;
        break;
      }
      case 3: {
        const start = 3 + (i % 6);
        const isPost = i % 2 === 0;
        const aOut = start + 1;
        const bOut = isPost ? start : start + 1;
        printed = `${aOut} ${bOut}`;
        claimed = (i % 4 === 0) ? `${start} ${start + 1}` : printed;
        code = `int a = ${start};\nint b = ${isPost ? 'a++' : '++a'};\nstd::cout << a << " " << b;`;
        break;
      }
      case 4: {
        const outer = 12 + (i % 10);
        const inner = 1 + (i % 9);
        printed = String(outer);
        claimed = (i % 2 === 0) ? printed : String(inner);
        code = `int x = ${outer};\n{\n    int x = ${inner};\n}\nstd::cout << x;`;
        break;
      }
      case 5: {
        const size = 5;
        const index = i % 2 === 0 ? 4 : 5;
        const valid = index < size;
        printed = valid ? String(index + 1) : 'Undefined Behavior';
        claimed = (i % 2 === 0) ? printed : '5';
        code = `int arr[5] = {1, 2, 3, 4, 5};\nstd::cout << arr[${index}];`;
        break;
      }
      case 6: {
        const x = i % 2 === 0;
        const y = i % 3 === 0;
        printed = (x || y) ? '1' : '0';
        claimed = (i % 5 === 0) ? (printed === '1' ? '0' : '1') : printed;
        code = `bool a = ${x};\nbool b = ${y};\nstd::cout << (a || b);`;
        break;
      }
      case 7: {
        const c = String.fromCharCode(65 + (i % 10));
        const offset = 1 + (i % 3);
        printed = String.fromCharCode(c.charCodeAt(0) + offset);
        claimed = (i % 2 === 0) ? printed : c;
        code = `char c = '${c}';\nc = c + ${offset};\nstd::cout << c;`;
        break;
      }
      case 8: {
        const val = 4 + (i % 9);
        const mult = 2 + (i % 3);
        printed = String(val);
        claimed = (i % 3 === 0) ? String(val * mult) : printed;
        code = `void change(int x) {\n    x = x * ${mult};\n}\nint main() {\n    int a = ${val};\n    change(a);\n    std::cout << a;\n}`;
        break;
      }
      default: {
        const x = 5 + (i % 8);
        const y = 10 + (i % 8);
        printed = String(Math.abs(x - y));
        claimed = (i % 2 === 0) ? printed : String(x + y);
        code = `int x = ${x};\nint y = ${y};\nint z = (x > y) ? (x - y) : (y - x);\nstd::cout << z;`;
        break;
      }
    }

    isTrue = String(claimed) === String(printed);
    generated.push({
      id: `daily_tf_${String(i).padStart(3, '0')}`,
      code,
      question: `True or False: this code prints ${claimed}.`,
      options: ['True', 'False'],
      answer: isTrue ? 'True' : 'False'
    });
  }
  return generated;
}

// Beginner Debug Mode questions. These appear randomly in special rooms after the first 3 rooms.
function generateBeginnerDebugQuestions(count = 100) {
  const generated = [];
  for (let i = 1; i <= count; i++) {
    const type = i % 10;
    let code = '';
    let question = 'اكشف الخطأ في الكود التالي:';
    let answer = '';
    let options = [];

    switch (type) {
      case 0:
        code = `struct Room${i} {\n    int id;\n    void show() { std::cout << id; }\n} // Debug this line`;
        answer = 'نقصان الفاصلة المنقوطة ; بعد تعريف struct أو class';
        options = [answer, 'لا يمكن وضع دالة داخل struct', 'يجب حذف int id', 'cout لا يعمل داخل الدوال'];
        break;
      case 1:
        code = `int main() {\n    int &ref;\n    int x = ${5 + i};\n    ref = x;\n}`;
        answer = 'المرجع Reference يجب تهيئته مباشرة عند تعريفه';
        options = [answer, 'المتغير x يجب أن يكون double', 'لا يمكن تعريف x داخل main', 'يجب استخدام cout قبل ref'];
        break;
      case 2:
        code = `int main() {\n    int arr[4] = {1, 2, 3, 4};\n    std::cout << arr[4];\n}`;
        answer = 'الفهرس arr[4] خارج الحدود لأن آخر فهرس صحيح هو 3';
        options = [answer, 'المصفوفة لازم تبدأ من 1', 'لا يمكن طباعة arr', 'يجب حذف الأقواس []'];
        break;
      case 3:
        code = `int main() {\n    int x = ${10 + i};\n    int y = 0;\n    std::cout << x / y;\n}`;
        answer = 'القسمة على صفر تسبب خطأ أثناء التشغيل';
        options = [answer, 'الناتج سيكون 0', 'الناتج سيكون x', 'لا يمكن تعريف y بقيمة 0 أبداً'];
        break;
      case 4:
        code = `int main() {\n    const int limit = ${i};\n    int *p = &limit;\n}`;
        answer = 'لا يمكن وضع عنوان const int داخل مؤشر عادي int*';
        options = [answer, 'const لا تعمل داخل main', 'المؤشرات لا تعمل مع int', 'لا يوجد خطأ'];
        break;
      case 5:
        code = `int main() {\n    int *p = nullptr;\n    *p = ${i};\n}`;
        answer = 'لا يجوز استخدام *p لأن p لا يشير إلى ذاكرة صالحة';
        options = [answer, 'nullptr يساوي 1', 'يجب طباعة p فقط دائماً', 'المؤشر يجب أن يكون char*'];
        break;
      case 6:
        code = `int main() {\n    if (${i} = 5) {\n        std::cout << "yes";\n    }\n}`;
        answer = 'لا يجوز الإسناد لقيمة رقمية ثابتة؛ المقارنة الصحيحة تكون == بين متغير وقيمة';
        options = [answer, 'if لا تعمل في C++', 'cout يجب أن يكون خارج if', 'لا يمكن طباعة string'];
        break;
      case 7:
        code = `int main() {\n    int count;\n    std::cout << count;\n}`;
        answer = 'المتغير count غير مهيأ وقد يطبع قيمة عشوائية';
        options = [answer, 'لا يمكن تعريف int بدون const', 'cout لا يطبع أرقام', 'يجب حذف main'];
        break;
      case 8:
        code = `void addOne(int x) {\n    x++;\n}\nint main() {\n    int a = ${i};\n    addOne(a);\n    std::cout << a;\n}`;
        answer = 'لا يوجد خطأ ترجمة؛ لكن التعديل لا يؤثر على a لأن التمرير بالنسخ';
        options = [answer, 'الدالة addOne لا يمكن أن تكون void', 'x++ ممنوعة', 'يجب استخدام class'];
        break;
      default:
        code = `int main() {\n    int x = ${i};\n    if (x > 0)\n        std::cout << "positive";\n        std::cout << "done";\n}`;
        answer = 'بدون أقواس، جملة cout الثانية خارج if وستنفذ دائماً';
        options = [answer, 'if تحتاج فاصلة منقوطة بعد الشرط', 'x لا يمكن مقارنته بصفر', 'لا يمكن استخدام أكثر من cout'];
        break;
    }

    generated.push({
      id: `debug_beginner_${String(i).padStart(3, '0')}`,
      code,
      question,
      options: shuffleArray(options),
      answer
    });
  }
  return generated;
}

// Export database globally
window.questionsDatabase = {
  beginner: generateQuestions('beginner', 200),
  intermediate: generateBeginnerHardQuestions(200),
  advanced: generateQuestions('intermediate', 200).map(q => ({ ...q, id: q.id.replace('intermediate', 'advanced') })),
  daily: generateDailyTrueFalseQuestions(100),
  debugRooms: generateBeginnerDebugQuestions(100),
  easyTimed: generateQuestions('beginner', 200).map(q => ({ ...q, id: `timed_${q.id}` })),
  exit: [
    {
      id: "e1",
      code: `std::cout << "Hello Programmer";`,
      question: "ماذا يطبع الكود التالي؟",
      options: ["Hello Programmer", "std", "cout", "خطأ"],
      answer: "Hello Programmer"
    },
    {
      id: "e2",
      code: `int x = 2;\nstd::cout << x * 5;`,
      question: "ما هو ناتج ضرب x * 5؟",
      options: ["10", "7", "2", "5"],
      answer: "10"
    },
    {
      id: "e3",
      code: `// This is C++ code`,
      question: "ماذا تعني العلامتان '//' في C++؟",
      options: ["تعليق لسطر واحد (Single-line Comment)", "عملية قسمة مكررة", "تعريف كلاس", "خطأ مجمع"],
      answer: "تعليق لسطر واحد (Single-line Comment)"
    },
    {
      id: "e4",
      code: `int x = 15;`,
      question: "ما نوع المتغير x الموضح؟",
      options: ["عدد صحيح (int)", "عدد عشري (double)", "حرف (char)", "منطقي (bool)"],
      answer: "عدد صحيح (int)"
    },
    {
      id: "e5",
      code: `std::cout << (10 > 5);`,
      question: "ما هي مخرجات المقارنة المنطقية السابقة؟",
      options: ["1", "0", "true", "false"],
      answer: "1"
    }
  ]
};



/* ==========================================================================
   CLEAN QUESTION BANK OVERRIDE v6.3
   - Beginner: only fundamentals. No struct/class/pointer/reference.
   - Intermediate: beginner-style topics but harder. No struct/class/pointer/reference.
   - Advanced: previous intermediate concepts.
   - Debug rooms: beginner-level bugs only. No struct/class/pointer/reference.
   ========================================================================== */
function uniqueOptionSet(answer, rawOptions) {
  const out = [];
  [answer, ...rawOptions].forEach(v => {
    const text = String(v);
    if (!out.includes(text)) out.push(text);
  });
  const genericFillers = ['0', '1', 'لا يطبع شيء', 'خطأ ترجمة', 'سلوك غير محدد', 'true', 'false', 'None'];
  let filler = 0;
  while (out.length < 4) {
    const numeric = Number(answer);
    const f = Number.isFinite(numeric)
      ? String(numeric + filler + 7)
      : genericFillers[filler % genericFillers.length] + (filler >= genericFillers.length ? ` ${filler}` : '');
    if (!out.includes(f)) out.push(f);
    filler += 1;
  }
  return shuffleArray(out.slice(0, 4));
}

function pushCleanQuestion(list, id, code, question, answer, options, hint) {
  const normalizedCode = String(code).replace(/\s+/g, ' ').trim();
  if (list.some(q => String(q.code).replace(/\s+/g, ' ').trim() === normalizedCode)) return;
  list.push({ id, code, question, options: uniqueOptionSet(answer, options), answer: String(answer), hint: hint || '' });
}

function generateBeginnerCleanQuestions(count = 200) {
  const list = [];
  for (let n = 0; list.length < count && n < count * 3; n++) {
    const t = n % 10;
    const v = Math.floor(n / 10);
    const id = `beginner_clean_${String(n + 1).padStart(3, '0')}`;
    switch (t) {
      case 0: {
        const a = 4 + v;
        const b = 2 + (v % 8);
        const c = 1 + (v % 5);
        const ans = a + b * c;
        pushCleanQuestion(list, id, `int a = ${a};\nint b = ${b};\nint c = ${c};\nstd::cout << a + b * c;`, 'ما الناتج المطبوع مع الانتباه لأولوية الضرب قبل الجمع؟', ans, [a + b + c, (a + b) * c, a * b + c], 'الضرب ينفذ قبل الجمع.');
        break;
      }
      case 1: {
        const a = 21 + v * 2;
        const b = 2 + (v % 6);
        const useMod = v % 2 === 0;
        const ans = useMod ? (a % b) : Math.floor(a / b);
        pushCleanQuestion(list, id, `int a = ${a};\nint b = ${b};\nstd::cout << ${useMod ? 'a % b' : 'a / b'};`, 'ما الناتج المطبوع من العملية الحسابية الصحيحة؟', ans, [ans + 1, ans + 2, 0], 'القسمة بين int تعطي عدداً صحيحاً، و % يعطي الباقي.');
        break;
      }
      case 2: {
        const limit = 4 + (v % 10);
        const step = 1 + (v % 3);
        let sum = 0;
        for (let i = 0; i < limit; i += step) sum += i;
        pushCleanQuestion(list, id, `int sum = 0;\nfor (int i = 0; i < ${limit}; i += ${step}) {\n    sum += i;\n}\nstd::cout << sum;`, 'ما قيمة sum بعد انتهاء حلقة for؟', sum, [sum + limit, sum + step, 0], 'اكتب قيم i التي تدخل الحلقة ثم اجمعها.');
        break;
      }
      case 3: {
        const start = 3 + (v % 18);
        const dec = 1 + (v % 3);
        let x = start, runs = 0;
        while (x > 0) { runs++; x -= dec; }
        pushCleanQuestion(list, id, `int x = ${start};\nint runs = 0;\nwhile (x > 0) {\n    runs++;\n    x -= ${dec};\n}\nstd::cout << runs;`, 'كم مرة ستتكرر حلقة while؟', runs, [runs + 1, Math.max(0, runs - 1), start], 'عدّ كل مرة يكون فيها x أكبر من صفر.');
        break;
      }
      case 4: {
        const start = 2 + (v % 15);
        const post = v % 2 === 0;
        const aOut = start + 1;
        const bOut = post ? start : start + 1;
        pushCleanQuestion(list, id, `int a = ${start};\nint b = ${post ? 'a++' : '++a'};\nstd::cout << a << " " << b;`, 'ما مخرجات a و b بالترتيب؟', `${aOut} ${bOut}`, [`${start} ${start}`, `${start + 1} ${start + 1}`, `${start} ${start + 1}`], 'a++ يعطي القيمة القديمة ثم يزيد، ++a يزيد أولاً ثم يعطي القيمة الجديدة.');
        break;
      }
      case 5: {
        const outer = 10 + v;
        const inner = 1 + (v % 9);
        pushCleanQuestion(list, id, `int x = ${outer};\n{\n    int x = ${inner};\n}\nstd::cout << x;`, 'ما القيمة المطبوعة بعد الخروج من النطاق الداخلي؟', outer, [inner, outer + inner, 0], 'المتغير داخل الأقواس مختلف عن المتغير الخارجي.');
        break;
      }
      case 6: {
        const arr = [1 + v, 3 + v, 5 + v, 7 + v, 9 + v];
        const idx = v % arr.length;
        pushCleanQuestion(list, id, `int arr[5] = {${arr.join(', ')}};\nstd::cout << arr[${idx}];`, 'ما العنصر الذي سيتم طباعته من المصفوفة؟', arr[idx], [idx, arr[0], 0], 'الفهرسة في C++ تبدأ من 0.');
        break;
      }
      case 7: {
        const a = v % 2 === 0;
        const b = v % 3 === 0;
        const useAnd = v % 2 === 0;
        const ans = useAnd ? (a && b ? 1 : 0) : (a || b ? 1 : 0);
        pushCleanQuestion(list, id, `bool a = ${a};\nbool b = ${b};\nstd::cout << (${useAnd ? 'a && b' : 'a || b'});`, 'ماذا سيطبع البرنامج كناتج للعملية المنطقية؟', ans, [ans ? 0 : 1, 'true', 'false'], 'C++ تطبع bool غالباً كـ 1 أو 0 عند استخدام cout.');
        break;
      }
      case 8: {
        const ch = String.fromCharCode(65 + (v % 18));
        const off = 1 + (v % 5);
        const ans = String.fromCharCode(ch.charCodeAt(0) + off);
        pushCleanQuestion(list, id, `char c = '${ch}';\nc = c + ${off};\nstd::cout << c;`, 'ما الحرف الذي سيتم طباعته؟', ans, [ch, String.fromCharCode(ch.charCodeAt(0) + off + 1), 'خطأ ترجمة'], 'الحروف لها قيم ASCII ويمكن تحريكها بإضافة رقم.');
        break;
      }
      default: {
        const val = 5 + (v % 20);
        const add = 2 + (v % 7);
        pushCleanQuestion(list, id, `void addValue(int x) {\n    x = x + ${add};\n}\nint main() {\n    int a = ${val};\n    addValue(a);\n    std::cout << a;\n}`, 'بما أن الدالة تستقبل بالنسخ، ما قيمة a النهائية؟', val, [val + add, add, 0], 'Pass by value يعني الدالة تعدل نسخة وليس المتغير الأصلي.');
        break;
      }
    }
  }
  return list.slice(0, count);
}

function generateIntermediateCleanQuestions(count = 200) {
  const list = [];
  for (let n = 0; list.length < count && n < count * 3; n++) {
    const t = n % 10;
    const v = Math.floor(n / 10);
    const id = `intermediate_clean_${String(n + 1).padStart(3, '0')}`;
    switch (t) {
      case 0: {
        const outer = 2 + (v % 5);
        const inner = 3 + (v % 6);
        let sum = 0;
        for (let i = 1; i <= outer; i++) for (let j = 0; j < inner; j += 2) sum += i + j;
        pushCleanQuestion(list, id, `int sum = 0;\nfor (int i = 1; i <= ${outer}; i++) {\n    for (int j = 0; j < ${inner}; j += 2) {\n        sum += i + j;\n    }\n}\nstd::cout << sum;`, 'ما القيمة المطبوعة بعد الحلقات المتداخلة؟', sum, [sum + outer, sum - inner, outer * inner], 'احسب قيم j أولاً ثم كررها لكل i.');
        break;
      }
      case 1: {
        const a = 30 + v * 3;
        const b = 3 + (v % 7);
        const c = 2 + (v % 8);
        const ans = Math.floor(a / b) + (a % c);
        pushCleanQuestion(list, id, `int a = ${a};\nint b = ${b};\nint c = ${c};\nstd::cout << (a / b) + (a % c);`, 'ما الناتج بعد الجمع بين القسمة الصحيحة وباقي القسمة؟', ans, [Math.floor(a / b), a % c, ans + 1], 'نفذ a / b كقسمة صحيحة ثم أضف a % c.');
        break;
      }
      case 2: {
        const a0 = 4 + (v % 12);
        const add = 2 + (v % 5);
        const bVal = a0;
        const aAfter = a0 + 1 + add;
        const cVal = aAfter + bVal;
        pushCleanQuestion(list, id, `int a = ${a0};
int b = a++;
a += ${add};
int c = a + b;
std::cout << c;`, 'ما قيمة c بعد تنفيذ الزيادات بالتسلسل؟', cVal, [aAfter, bVal, a0 + add], 'نفذ كل سطر لوحده، لا تجمع عمليات الزيادة في نفس التعبير.');
        break;
      }
      case 3: {
        const base = 2 + (v % 9);
        const arr = Array.from({length: 6}, (_, k) => base + k * 3);
        const idx = (v * 2 + 1) % 6;
        const ans = arr[idx];
        pushCleanQuestion(list, id, `int arr[6] = {${arr.join(', ')}};\nint index = (${v} * 2 + 1) % 6;\nstd::cout << arr[index];`, 'ما قيمة العنصر المطبوعة من المصفوفة؟', ans, [idx, arr[0], arr[5]], 'احسب index أولاً ثم اختر العنصر.');
        break;
      }
      case 4: {
        const x = 8 + v;
        const y = 3 + (v % 6);
        const ans = (x % 2 === 0) ? (x + y) : (x * y);
        pushCleanQuestion(list, id, `int x = ${x};\nint y = ${y};\nint z = (x % 2 == 0) ? (x + y) : (x * y);\nstd::cout << z;`, 'ما قيمة z بعد تنفيذ العامل الشرطي؟', ans, [x + y, x * y, Math.abs(x - y)], 'إذا كان x زوجي اختار x+y، غير ذلك اختار x*y.');
        break;
      }
      case 5: {
        const a = v % 2 === 0;
        const b = v % 3 === 0;
        const c = v % 4 === 0;
        const ans = ((a && !b) || c) ? 1 : 0;
        pushCleanQuestion(list, id, `bool a = ${a};\nbool b = ${b};\nbool c = ${c};\nstd::cout << ((a && !b) || c);`, 'ما الناتج المنطقي المطبوع؟', ans, [ans ? 0 : 1, 'true', 'false'], 'ابدأ بـ !b ثم && ثم ||.');
        break;
      }
      case 6: {
        const start = 10 + (v % 18);
        let x = start, runs = 0, total = 0;
        while (x > 1) { runs++; total += x % 3; x -= 2; }
        pushCleanQuestion(list, id, `int x = ${start};\nint total = 0;\nwhile (x > 1) {\n    total += x % 3;\n    x -= 2;\n}\nstd::cout << total;`, 'ما قيمة total بعد انتهاء while؟', total, [runs, total + 1, 0], 'كل دورة أضف باقي قسمة x على 3 ثم أنقص x بمقدار 2.');
        break;
      }
      case 7: {
        const limit = 5 + (v % 10);
        let total = 0;
        for (let i = 0; i <= limit; i++) { if (i % 2 === 0) continue; total += i; }
        pushCleanQuestion(list, id, `int total = 0;\nfor (int i = 0; i <= ${limit}; i++) {\n    if (i % 2 == 0) continue;\n    total += i;\n}\nstd::cout << total;`, 'ما مجموع الأعداد التي سيتم إضافتها؟', total, [total + limit, Math.floor(limit / 2), 0], 'continue يتجاوز الأعداد الزوجية، لذلك اجمع الفردية فقط.');
        break;
      }
      case 8: {
        const outer = 20 + v;
        const inner = 4 + (v % 8);
        const add = 3 + (v % 6);
        const ans = outer + add;
        pushCleanQuestion(list, id, `int value = ${outer};\n{\n    int value = ${inner};\n    value *= 2;\n}\nvalue += ${add};\nstd::cout << value;`, 'ما القيمة المطبوعة بعد النطاق الداخلي؟', ans, [inner * 2 + add, outer, add], 'التعديل داخل النطاق لا يغير value الخارجي.');
        break;
      }
      default: {
        const val = 7 + (v % 20);
        const mult = 2 + (v % 5);
        const add = 1 + (v % 9);
        const ans = val * mult + add;
        pushCleanQuestion(list, id, `int transform(int x) {\n    x = x * ${mult};\n    return x + ${add};\n}\nint main() {\n    int a = ${val};\n    a = transform(a);\n    std::cout << a;\n}`, 'ما قيمة a بعد إرجاع ناتج الدالة؟', ans, [val, val * mult, ans - add], 'هذه المرة النتيجة رجعت من الدالة وتم تخزينها في a.');
        break;
      }
    }
  }
  return list.slice(0, count);
}

function generateAdvancedFoundationQuestions(count = 200) {
  const list = [];
  const names = ['Node', 'Config', 'Packet', 'Device', 'Session', 'Buffer', 'Worker', 'Cache', 'Engine', 'Record'];
  for (let n = 0; list.length < count && n < count * 3; n++) {
    const t = n % 10;
    const v = Math.floor(n / 10);
    const id = `advanced_foundation_${String(n + 1).padStart(3, '0')}`;
    switch (t) {
      case 0: {
        const start = 20 + v;
        const newVal = 3 + (v % 30);
        pushCleanQuestion(list, id, `int x = ${start};\nint *p = &x;\n*p = ${newVal};\nstd::cout << x;`, 'ما قيمة x بعد تعديلها من خلال المؤشر؟', newVal, [start, 0, 'عنوان ذاكرة'], 'المؤشر p يشير إلى x، لذلك *p يغير x نفسها.');
        break;
      }
      case 1: {
        const start = 10 + v;
        const add = 2 + (v % 15);
        pushCleanQuestion(list, id, `int x = ${start};\nint &ref = x;\nref += ${add};\nstd::cout << x;`, 'ما قيمة x بعد تعديل المرجع ref؟', start + add, [start, add, 0], 'المرجع اسم آخر لنفس المتغير.');
        break;
      }
      case 2: {
        const val = 100 + v;
        const cls = `${names[v % names.length]}Box${v}`;
        pushCleanQuestion(list, id, `class ${cls} {\npublic:\n    int id = 0;\n    ${cls}(int value) { id = value; }\n};\nint main() {\n    ${cls} obj(${val});\n    std::cout << obj.id;\n}`, 'ما قيمة id بعد إنشاء الكائن؟', val, [0, val + 1, 'خطأ ترجمة'], 'الـ constructor يضع value داخل id.');
        break;
      }
      case 3: {
        const a = 5 + v;
        pushCleanQuestion(list, id, `int x = ${a};\nint y = ${a};\nint *p1 = &x;\nint *p2 = &y;\nstd::cout << (p1 == p2);`, 'هل المؤشران p1 و p2 يشيران لنفس العنوان؟', 0, [1, 'true', 'خطأ ترجمة'], 'القيم متساوية لكن العناوين مختلفة.');
        break;
      }
      case 4: {
        const marker = String.fromCharCode(65 + (v % 20));
        pushCleanQuestion(list, id, `class A { public: A() { std::cout << "${marker}"; } };\nclass B : public A { public: B() { std::cout << "B"; } };\nint main() { B obj; }`, 'ما ترتيب طباعة الـ constructors عند إنشاء B؟', `${marker}B`, [`B${marker}`, 'B', marker], 'Constructor الكلاس الأب يعمل قبل الابن.');
        break;
      }
      case 5: {
        const size = 3 + (v % 8);
        pushCleanQuestion(list, id, `int *arr = new int[${size}];\n// use arr\ndelete[] arr;`, 'هل طريقة تحرير الذاكرة صحيحة؟', 'صحيح، لأن الحجز تم باستخدام new[] والتحرير يكون delete[]', ['خطأ، يجب delete فقط', 'لا حاجة للتحرير', 'خطأ ترجمة'], 'new[] يقابلها delete[].');
        break;
      }
      case 6: {
        const s = `${names[v % names.length]}Struct${v}`;
        const active = 1 + (v % 4);
        pushCleanQuestion(list, id, `struct ${s} {\n    int active = ${active};\n    char mode = 'A';\n};\nint main() {\n    ${s} item;\n    std::cout << item.active;\n}`, 'ما القيمة المطبوعة للعضو active داخل struct؟', active, [0, 'A', 'خطأ لأن struct لا يدعم أعضاء'], 'في C++ يمكن للـ struct أن يحتوي أعضاء وقيم ابتدائية.');
        break;
      }
      case 7: {
        const val = 4 + (v % 12);
        const mult = 2 + (v % 6);
        pushCleanQuestion(list, id, `void scale(int &n) {\n    n *= ${mult};\n}\nint main() {\n    int val = ${val};\n    scale(val);\n    std::cout << val;\n}`, 'ما قيمة val بعد التمرير بالمرجع؟', val * mult, [val, mult, 0], 'Pass by reference يسمح للدالة بتعديل المتغير الأصلي.');
        break;
      }
      case 8: {
        const val = 50 + v;
        pushCleanQuestion(list, id, `void leak() {\n    int *data = new int(${val});\n}\nint main() {\n    leak();\n}`, 'ما المشكلة في الدالة leak؟', 'تسريب ذاكرة لأن data لم يتم تحريره باستخدام delete', ['لا توجد مشكلة', 'خطأ ترجمة مباشر', 'يجب استخدام cout'], 'أي new بدون delete مناسب قد يسبب memory leak.');
        break;
      }
      default: {
        const letter = String.fromCharCode(65 + (v % 20));
        const cls = `${names[v % names.length]}Copy${v}`;
        pushCleanQuestion(list, id, `class ${cls} {\npublic:\n    ${cls}() {}\n    ${cls}(const ${cls} &other) { std::cout << "${letter}"; }\n};\nint main() {\n    ${cls} a;\n    ${cls} b = a;\n}`, 'ماذا يطبع الكود عند نسخ الكائن؟', letter, ['لا يطبع شيء', '0', 'خطأ ترجمة'], 'إنشاء b من a يستدعي copy constructor.');
        break;
      }
    }
  }
  return list.slice(0, count);
}

function generateBeginnerDebugCleanQuestions(count = 100) {
  const list = [];
  for (let n = 0; list.length < count && n < count * 3; n++) {
    const t = n % 10;
    const v = Math.floor(n / 10);
    const id = `debug_clean_${String(n + 1).padStart(3, '0')}`;
    switch (t) {
      case 0:
        pushCleanQuestion(list, id, `int main() {\n    int x = ${5 + v}\n    std::cout << x;\n}`, 'Debug Mode: أين الخطأ؟', 'ناقص فاصلة منقوطة ; بعد تعريف x', ['x لا يمكن أن يكون int', 'cout ممنوع داخل main', 'يجب حذف main'], 'راجع نهاية سطر تعريف المتغير.');
        break;
      case 1:
        pushCleanQuestion(list, id, `int main() {\n    int x = ${4 + v};\n    std::cout << y;\n}`, 'Debug Mode: لماذا يفشل الكود؟', 'المتغير y غير معرّف', ['x غير معرّف', 'cout لا يطبع متغيرات', 'لا يوجد خطأ'], 'انظر إلى اسم المتغير داخل cout.');
        break;
      case 2:
        pushCleanQuestion(list, id, `int main() {\n    int arr[3] = {1, 2, 3};\n    std::cout << arr[3];\n}`, 'Debug Mode: ما المشكلة؟', 'الفهرس 3 خارج حدود المصفوفة لأن آخر فهرس هو 2', ['المصفوفة لا يمكن أن تحتوي 3 عناصر', 'cout خطأ', 'لازم نبدأ من فهرس 1'], 'الفهارس تبدأ من 0.');
        break;
      case 3:
        pushCleanQuestion(list, id, `int main() {\n    int x = ${v};\n    if (x = 5) {\n        std::cout << "yes";\n    }\n}`, 'Debug Mode: ما الخطأ المنطقي؟', 'تم استخدام = بدل == داخل الشرط', ['if لا تعمل مع int', 'yes كلمة ممنوعة', 'يجب حذف الأقواس'], 'المقارنة تحتاج == وليس =.');
        break;
      case 4:
        pushCleanQuestion(list, id, `int main() {\n    int x = ${v};\n    if (x > 0)\n        std::cout << "positive";\n        std::cout << "done";\n}`, 'Debug Mode: ما المشكلة المحتملة؟', 'بدون أقواس، السطر الثاني من cout خارج if وسينفذ دائماً', ['x لا يقارن بصفر', 'cout لا يطبع نصوص', 'لا يوجد أي سطر ينفذ'], 'الأقواس تحدد جسم الشرط.');
        break;
      case 5:
        pushCleanQuestion(list, id, `int main() {\n    int x;\n    std::cout << x;\n}`, 'Debug Mode: ما المشكلة؟', 'المتغير x غير مهيأ وقد يطبع قيمة عشوائية', ['x ثابت ولا يتغير', 'cout يحتاج فاصلة', 'لا يمكن تعريف int'], 'أي متغير محلي غير مهيأ قيمته غير مضمونة.');
        break;
      case 6:
        pushCleanQuestion(list, id, `int main() {\n    int a = ${10 + v};\n    int b = 0;\n    std::cout << a / b;\n}`, 'Debug Mode: ما الخطأ الخطير؟', 'قسمة على صفر أثناء التشغيل', ['a يجب أن يكون float', 'b لا يمكن أن يكون صفر كمتغير', 'cout يطبع صفر'], 'لا تقسم على صفر.');
        break;
      case 7:
        pushCleanQuestion(list, id, `void addOne(int x) {\n    x++;\n}\nint main() {\n    int a = ${3 + v};\n    addOne(a);\n    std::cout << a;\n}`, 'Debug Mode: لماذا لا تتغير a؟', 'الدالة تستقبل بالنسخ، لذلك تعدل نسخة من a', ['x++ لا يعمل', 'void يوقف البرنامج', 'a غير معرفة'], 'Pass by value لا يغير الأصل.');
        break;
      case 8:
        pushCleanQuestion(list, id, `int main() {\n    bool ok = false;\n    if (ok) {\n        std::cout << "open";\n    }\n}`, 'Debug Mode: لماذا لا تتم الطباعة؟', 'لأن ok قيمتها false فالشرط لا ينفذ', ['bool لا يعمل مع if', 'open ليست string', 'يجب استخدام for'], 'الشرط ينفذ فقط عندما تكون القيمة true.');
        break;
      default:
        pushCleanQuestion(list, id, `int main() {\n    int total = 0;\n    for (int i = 1; i < ${4 + (v % 8)}; i++) {\n        total += i;\n    }\n    std::cout << total;\n}`, 'Debug Mode: ما أهم نقطة يجب الانتباه لها؟', 'شرط الحلقة يستخدم < لذلك آخر قيمة لا تدخل الحلقة', ['الحلقة لا تعمل أبداً', 'total لا يمكن جمعه', 'i يبدأ من صفر'], 'انتبه للفرق بين < و <=.');
        break;
    }
  }
  return list.slice(0, count);
}

(function applyCleanQuestionBanksV63() {
  if (!window.questionsDatabase) window.questionsDatabase = {};
  window.questionsDatabase.beginner = generateBeginnerCleanQuestions(200);
  window.questionsDatabase.intermediate = generateIntermediateCleanQuestions(200);
  window.questionsDatabase.advanced = generateAdvancedFoundationQuestions(200);
  window.questionsDatabase.debugRooms = generateBeginnerDebugCleanQuestions(100);
  window.questionsDatabase.easyTimed = generateBeginnerCleanQuestions(200).map((q, idx) => ({ ...q, id: `timed_clean_${String(idx + 1).padStart(3, '0')}` }));
})();
