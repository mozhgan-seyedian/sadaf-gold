/** تبدیل عدد به ارقام فارسی با جداکننده هزارگان */
export const fa = (n, digits = 0) =>
  Number(n).toLocaleString('fa-IR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
