/* Apps Script của tab "Kịch bản" (Sheet › Extensions › Apps Script › kichban).
   - doGet: trả cả tab dạng JSON để trang đọc bản trực tiếp.
   - doPost: nhận chỉnh sửa từ chế độ Sửa trên trang (tự lưu khi gõ) và ghi vào Sheet. Gửi changes rỗng = chỉ kiểm mã sửa.
     • Phải đúng mã sửa: Project Settings › Script properties › EDIT_KEY.
     • Chỉ ghi 2 cột: Tóm tắt và Link Shopee. Không ghi ô có công thức.
     • Tìm dòng theo tên món (cột Món, phải duy nhất).
     • Chỉ ghi khi ô trong Sheet vẫn giống lúc mở form; ai vừa sửa trong Sheet thì trả "conflict", không ghi đè.
   Sửa file này xong: Deploy › Manage deployments › bút chì › Version: New version › Deploy (giữ nguyên link /exec). */

const TAB = 'Kịch bản';
const EDITABLE = { tomtat: ['tom tat', 'gioi thieu'], link: ['link shopee', 'link san pham'] };
const MAX_LEN = 5000;

function doGet() {
  const sh = SpreadsheetApp.getActive().getSheetByName(TAB);
  const values = sh.getDataRange().getDisplayValues();
  return json_({ values });
}

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad', msg: 'Dữ liệu gửi lên không đọc được' }); }

  const key = PropertiesService.getScriptProperties().getProperty('EDIT_KEY');
  if (!key) return json_({ ok: false, error: 'nokey', msg: 'Chưa đặt EDIT_KEY trong Script properties' });
  if (String(req.key || '') !== key) return json_({ ok: false, error: 'key' });

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json_({ ok: false, error: 'busy', msg: 'Sheet đang bận, bấm lưu lại' });
  try {
    const sh = SpreadsheetApp.getActive().getSheetByName(TAB);
    const values = sh.getDataRange().getDisplayValues();
    const head = values[0].map(norm_);
    const nameCol = head.findIndex(h => ['mon', 'san pham', 'ten mon', 'ten san pham'].some(a => h === a || h.indexOf(a + ' ') === 0));
    if (nameCol < 0) return json_({ ok: false, error: 'nocol', msg: 'Không thấy cột Món' });

    const rows = [];
    values.forEach((r, i) => { if (i && clean_(r[nameCol]) === clean_(req.name)) rows.push(i); });
    if (rows.length !== 1) return json_({ ok: false, error: rows.length ? 'dup' : 'notfound', msg: rows.length ? 'Có nhiều món trùng tên' : 'Không thấy món này trong Sheet' });
    const r = rows[0];

    const plan = [];
    const changes = req.changes || {};
    for (const field in changes) {
      const alias = EDITABLE[field];
      if (!alias) return json_({ ok: false, error: 'field', msg: 'Không được sửa cột ' + field });
      const c = head.findIndex(h => alias.some(a => h.indexOf(a) === 0));
      if (c < 0) return json_({ ok: false, error: 'nocol', msg: 'Không thấy cột ' + alias[0] });
      const cell = sh.getRange(r + 1, c + 1);
      if (cell.getFormula()) return json_({ ok: false, error: 'formula', msg: 'Ô này là công thức, sửa trong Sheet' });
      if (clean_(values[r][c]) !== clean_(changes[field].old)) return json_({ ok: false, error: 'conflict', field: field, current: currentOf_(head, values[r]) });
      let v = String(changes[field].value == null ? '' : changes[field].value);
      if (v.length > MAX_LEN) return json_({ ok: false, error: 'long', msg: 'Nội dung dài quá ' + MAX_LEN + ' ký tự' });
      if (/^=/.test(v)) v = "'" + v;   // không cho thành công thức
      plan.push([cell, v]);
    }
    plan.forEach(([cell, v]) => cell.setValue(v));
    return json_({ ok: true, row: r + 1, wrote: plan.length });
  } finally {
    lock.releaseLock();
  }
}

function currentOf_(head, row) {   // giá trị hiện tại của các cột sửa được, để trang hỏi "giữ bản nào"
  const cur = {};
  for (const f in EDITABLE) { const c = head.findIndex(h => EDITABLE[f].some(a => h.indexOf(a) === 0)); if (c >= 0) cur[f] = row[c]; }
  return cur;
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function clean_(s) {
  return String(s == null ? '' : s).replace(/\u00a0/g, ' ').replace(/\r/g, '').trim();
}
function norm_(s) {
  return clean_(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase()
    .replace(/[–—:_()]/g, ' ').replace(/\s+/g, ' ').trim();
}
