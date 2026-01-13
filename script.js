let lang = "en";

function toggleLang() {
  const en = document.querySelectorAll(".en");
  const ar = document.querySelectorAll(".ar");

  if (lang === "en") {
    en.forEach(e => e.style.display = "none");
    ar.forEach(a => a.style.display = "block");
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    lang = "ar";
  } else {
    ar.forEach(a => a.style.display = "none");
    en.forEach(e => e.style.display = "block");
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    lang = "en";
  }
}

  const containerEn = document.getElementById('site-container-en');
  containerEn.addEventListener('keydown', function(e) {
    if(e.target.classList.contains('site-input-en') && e.key === 'Enter') {
      e.preventDefault();
      if(e.target.value.trim() !== "") { // شرط: الحقل ليس فارغ
        const newInput = document.createElement('input');
        newInput.type = 'text';
        newInput.className = 'site-input-en';
        newInput.placeholder = '';
        containerEn.appendChild(newInput);
      }
    }
  });

document.getElementById("downloadPDF").addEventListener("click", () => {
  const element = document.getElementById("proposal-section"); 

  // اخفاء أزرار الدفع مؤقتاً
  const paymentButtons = document.querySelectorAll('.payment-btn');
  paymentButtons.forEach(btn => btn.classList.add('pdf-hidden'));

  // اخفاء زر اللغة فقط في الهيدر مؤقتاً
  const langBtn = document.querySelector('header .lang-btn');
  langBtn.classList.add('pdf-hidden');

  const opt = {
    margin:       [10, 10, 10, 10], // top, left, bottom, right (mm)
    filename:     'IBADA_Proposal.pdf',
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2, scrollY: 0, useCORS: true },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak:    { mode: ['css', 'legacy'] }
  };

  html2pdf().set(opt).from(element).save().then(() => {
    // إظهار الزر والأزرار مرة ثانية بعد حفظ PDF
    paymentButtons.forEach(btn => btn.classList.remove('pdf-hidden'));
    langBtn.classList.remove('pdf-hidden');
  });
});

