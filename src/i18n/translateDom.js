const arToEn = {
  "تدريب سريري عملي · للسعودية والعالم العربي": "Practical clinical training · for Saudi Arabia and the Arab world",
  "ابدأ حالة مجانية": "Start a free case",
  "اشترك في الكورس الآن": "Subscribe to the course",
  "10 حالات تفاعلية مجانية دون تسجيل · محتوى تعليمي بإشراف طبي، والتدريب لا يغني عن التقييم السريري.": "10 free interactive cases without registration · medically supervised educational content; training does not replace clinical assessment.",
  "المحطات الخمس وحالاتها العملية": "Five stations and their practical cases",
  "إصابة بعد حادث": "Post-injury trauma",
  "البطن": "Abdomen",
  "اشتباه اندحاس قلبي": "Suspected cardiac tamponade",
  "القلب": "Heart",
  "ضيق تنفس حاد": "Acute dyspnea",
  "الرئة": "Lungs",
  "قلة بول مفاجئة": "Sudden oliguria",
  "الكلية والمثانة": "Kidneys and bladder",
  "ألم بطني وصدمة": "Abdominal pain and shock",
  "أوردة وشرايين": "Veins and arteries",
  "من الأساسيات إلى القرار": "From fundamentals to decision-making",
  "خطة الورشة التدريبية": "Workshop plan",
  "ورشة مكثفة مدتها 6 ساعات، بترتيب واضح من الأساسيات إلى الحالات.": "A focused 6-hour workshop with a clear progression from fundamentals to cases.",
  "لمن الورشة؟": "Who is the workshop for?",
  "ماذا ستحصل عليه؟": "What will you take home?",
  "دليل المتدرب المصوّر، 55 صفحة": "Illustrated trainee guide, 55 pages",
  "بنك أسئلة و6 حالات فيديو تفاعلية": "Question bank and 6 interactive video cases",
  "قائمة المراجعة العملية": "Practical review checklist",
  "قالب التقرير الطبي الموحّد": "Standardized medical report template",
};

export function translateDom(root, language) {
  const toApply = language === "en" ? arToEn : Object.fromEntries(
    Object.entries(arToEn).map(([arabic, english]) => [english, arabic]),
  );

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  textNodes.forEach((node) => {
    const value = node.nodeValue?.trim();
    if (value && toApply[value]) node.textContent = node.textContent.replace(value, toApply[value]);
  });

  root.querySelectorAll("[aria-label]").forEach((element) => {
    const value = element.getAttribute("aria-label");
    if (toApply[value]) element.setAttribute("aria-label", toApply[value]);
  });
}
