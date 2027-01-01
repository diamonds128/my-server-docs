// public/scripts/era.js
// 计算大乾王朝年号「水元」的纪年，填充 [data-era] 元素。
// 水元元年 = 乙巳年（甲辰年的下一年），按中国传统历法（农历 / 干支纪年）以正月初一为岁首：
// 乙巳年正月初一 = 2025 年 1 月 29 日（春节）。此后水元 N 年即农历 N+2024 年（丙午 → 水元 2 年）。
// 显示格式：水元 ＋ 汉字年数（元年／二年／六十一年…）＋ 当日农历月日，如「水元二年十一月廿四」。
// 日期一律按北京时间（UTC+8）判定，跨零点（除夕／初一）后自动更新。
// 农历换算数据：标准 lunarInfo 表（1900–2100，每天一条 20 位月历位图），
// 取自 solarlunar（ISC 许可，https://github.com/yize/solarlunar）。
// 与 uptime.js 同理：Starlight 客户端路由下需监听 astro:page-load，用标记防重复绑定。
(function () {
  var LUNAR_INFO = [19416,19168,42352,21717,53856,55632,91476,22176,39632,21970,19168,42422,42192,53840,119381,46400,54944,44450,38320,84343,18800,42160,46261,27216,27968,109396,11104,38256,21234,18800,25958,54432,59984,28309,23248,11104,100067,37600,116951,51536,54432,120998,46416,22176,107956,9680,37584,53938,43344,46423,27808,46416,86869,19872,42416,83315,21168,43432,59728,27296,44710,43856,19296,43748,42352,21088,62051,55632,23383,22176,38608,19925,19152,42192,54484,53840,54616,46400,46752,103846,38320,18864,43380,42160,45690,27216,27968,44870,43872,38256,19189,18800,25776,29859,59984,27480,23232,43872,38613,37600,51552,55636,54432,55888,30034,22176,43959,9680,37584,51893,43344,46240,47780,44368,21977,19360,42416,86390,21168,43312,31060,27296,44368,23378,19296,42726,42208,53856,60005,54576,23200,30371,38608,19195,19152,42192,118966,53840,54560,56645,46496,22224,21938,18864,42359,42160,43600,111189,27936,44448,84835,37744,18936,18800,25776,92326,59984,27424,108228,43744,37600,53987,51552,54615,54432,55888,23893,22176,42704,21972,21200,43448,43344,46240,46758,44368,21920,43940,42416,21168,45683,26928,29495,27296,44368,84821,19296,42352,21732,53600,59752,54560,55968,92838,22224,19168,43476,42192,53584,62034,54560];

  var DIGITS = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  var UNITS = ['', '十', '百', '千'];
  var MONTH_NAMES = ['正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
  var DAY_NAMES = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
                   '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
                   '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'];

  function leapMonth(y) { return LUNAR_INFO[y - 1900] & 0xf; }
  function leapDays(y) { return leapMonth(y) ? (LUNAR_INFO[y - 1900] & 0x10000 ? 30 : 29) : 0; }
  function monthDays(y, m) { return LUNAR_INFO[y - 1900] & (0x10000 >> m) ? 30 : 29; }
  function yearDays(y) {
    var sum = 348;
    for (var i = 0x8000; i > 0x8; i >>= 1) sum += LUNAR_INFO[y - 1900] & i ? 1 : 0;
    return sum + leapDays(y);
  }

  // 公历 → 农历：返回 { year, month, day, isLeap }（支持 1900–2100）
  function toLunar(y, m, d) {
    var offset = (Date.UTC(y, m - 1, d) - Date.UTC(1900, 0, 31)) / 86400000;
    var i, temp = 0;
    for (i = 1900; i < 2101 && offset > 0; i++) { temp = yearDays(i); offset -= temp; }
    if (offset < 0) { offset += temp; i--; }
    var year = i, leap = leapMonth(year), isLeap = false;
    for (i = 1; i < 13 && offset > 0; i++) {
      if (leap > 0 && i === leap + 1 && !isLeap) { --i; isLeap = true; temp = leapDays(year); }
      else temp = monthDays(year, i);
      if (isLeap && i === leap + 1) isLeap = false;
      offset -= temp;
    }
    if (offset === 0 && leap > 0 && i === leap + 1) {
      if (isLeap) isLeap = false; else { isLeap = true; --i; }
    }
    if (offset < 0) { offset += temp; --i; }
    return { year: year, month: i, day: offset + 1, isLeap: isLeap };
  }

  // 年数转汉字：1 → 元，11 → 十一，61 → 六十一，121 → 一百二十一
  function eraYear(n) {
    if (n <= 1) return '元';
    var s = String(n), out = '', zero = false;
    for (var i = 0; i < s.length; i++) {
      var d = +s[i], pos = s.length - 1 - i;
      if (d === 0) { zero = true; continue; }
      if (zero) { out += '零'; zero = false; }
      out += DIGITS[d] + UNITS[pos];
    }
    if (out.indexOf('一十') === 0) out = out.slice(1);
    return out;
  }

  var timer = null;
  function scheduleMidnight() {
    if (timer) clearTimeout(timer);
    var chinaNow = Date.now() + 8 * 3600 * 1000;
    var nextDay = (Math.floor(chinaNow / 86400000) + 1) * 86400000;
    timer = setTimeout(function () { fillEra(); scheduleMidnight(); }, nextDay - chinaNow + 1000);
  }

  function fillEra() {
    // 按北京时间取当天的公历年月日
    var now = new Date(Date.now() + 8 * 3600 * 1000);
    var y = now.getUTCFullYear(), m = now.getUTCMonth() + 1, d = now.getUTCDate();
    var text;
    if (y >= 1900 && y <= 2100) {
      var l = toLunar(y, m, d);
      var era = l.year - 2024; // 乙巳年（2025）为水元元年
      text = '水元' + eraYear(Math.max(era, 1)) + '年' + (l.isLeap ? '闰' : '') + MONTH_NAMES[l.month - 1] + DAY_NAMES[l.day - 1];
    } else {
      // 超出 lunarInfo 表范围时退化为公历年估算，仅作兜底
      text = '水元' + eraYear(Math.max(y - 2024, 1)) + '年';
    }
    document.querySelectorAll('[data-era]').forEach(function (el) {
      el.textContent = text;
    });
  }

  function init() {
    fillEra();
    scheduleMidnight();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  if (!window.__eraPageLoadBound) {
    window.__eraPageLoadBound = true;
    document.addEventListener('astro:page-load', init);
  }
})();
