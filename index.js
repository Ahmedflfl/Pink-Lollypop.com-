/* script.js — تحسين التعامل مع الأزرار + دوال الحساب */
(() => {
    // ensure saved monthly data structure (array of day objects)
    let monthlyData = JSON.parse(localStorage.getItem('pinkData') || '[]');
  
    // expose functions globally (keeps compatibility with inline onclick)
    window.changeCount = changeCount;
    window.endDay = endDay;
    window.showMonthlyReport = showMonthlyReport;
  
    // make sure all buttons behave as simple buttons (no accidental form submit)
    document.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('button').forEach(b => {
        // set type button to avoid submitting
        if (!b.hasAttribute('type')) b.setAttribute('type', 'button');
      });
      // hook up keyboard-friendly behavior: Enter in number fields won't submit
      document.querySelectorAll('input[type="number"]').forEach(inp=>{
        inp.addEventListener('keydown', (e)=>{
          if (e.key === 'ArrowUp'){ e.preventDefault(); changeCount(inp.id, 1); }
          if (e.key === 'ArrowDown'){ e.preventDefault(); changeCount(inp.id, -1); }
        });
      });
      // initialize UI from any saved values
      restoreUI();
    });
  
    // increment/decrement helper
    function changeCount(id, delta){
      const el = document.getElementById(id);
      if (!el) return;
      const cur = Math.max(0, parseInt(el.value || el.textContent || '0') );
      const next = Math.max(0, cur + delta);
      // if it's an input element, set value; otherwise set textContent
      if (el.tagName.toLowerCase() === 'input') el.value = next;
      else el.textContent = next;
    }
  
    // read numeric helper (handles input or span)
    function readNum(id){
      const el = document.getElementById(id);
      if(!el) return 0;
      const raw = el.tagName.toLowerCase() === 'input' ? el.value : el.textContent;
      return Math.max(0, parseInt(raw || 0));
    }
  
    // show daily report & save entry
    function endDay(){
      const buyers = readNum('buyers');
      const visitors = readNum('visitors');
      const bills = readNum('bills') || buyers;
      const dateEl = document.getElementById('daily-date');
      const date = (dateEl && dateEl.value) ? dateEl.value : new Date().toISOString().split('T')[0];
  
      const total = buyers + visitors;
      if(total === 0){
        alert('من فضلك أدخل عدد الزوار أو المشترين قبل إنهاء اليوم');
        return;
      }
  
      const buyersPercent = total > 0 ? ((buyers/total)*100).toFixed(1) : '0.0';
      const visitorsPercent = total > 0 ? ((visitors/total)*100).toFixed(1) : '0.0';
  
      // display daily
      const dailyShow = document.getElementById('daily-date-show');
      if(dailyShow) dailyShow.textContent = `📆 التاريخ: ${date}`;
      const dailyBuyers = document.getElementById('daily-buyers');
      const dailyVisitors = document.getElementById('daily-visitors');
      const dailyBills = document.getElementById('daily-bills');
      if(dailyBuyers) dailyBuyers.innerHTML = `نسبة المشترين: <span class="percent">${buyersPercent}%</span> (${buyers} عميل)`;
      if(dailyVisitors) dailyVisitors.innerHTML = `نسبة غير المشترين: <span class="percent">${visitorsPercent}%</span> (${visitors} عميل)`;
      if(dailyBills) dailyBills.textContent = `عدد الفواتير: ${bills}`;
  
      // save to monthlyData (avoid duplicate dates: overwrite if exists)
      const existing = monthlyData.findIndex(d => d.date === date);
      const record = { date, buyers, visitors, bills };
      if (existing >= 0) monthlyData[existing] = record;
      else monthlyData.push(record);
  
      localStorage.setItem('pinkData', JSON.stringify(monthlyData));
  
      // reset UI counters (clear inputs to 0)
      const ids = ['buyers','visitors','bills'];
      ids.forEach(id=>{
        const el = document.getElementById(id);
        if(!el) return;
        if(el.tagName.toLowerCase() === 'input') el.value = 0;
        else el.textContent = 0;
      });
  
      alert('✅ تم إنهاء اليوم وحفظ التقرير');
    }
  
    // monthly report (from-to)
    function showMonthlyReport(){
      const from = document.getElementById('fromDate') ? document.getElementById('fromDate').value : '';
      const to = document.getElementById('toDate') ? document.getElementById('toDate').value : '';
      if(!from || !to){ alert('من فضلك اختر التواريخ (من - إلى)'); return; }
  
      const filtered = monthlyData.filter(d => d.date >= from && d.date <= to);
      const totalBuyers = filtered.reduce((s, r) => s + (r.buyers||0), 0);
      const totalVisitors = filtered.reduce((s, r) => s + (r.visitors||0), 0);
      const totalBills = filtered.reduce((s, r) => s + (r.bills||0), 0);
      const total = totalBuyers + totalVisitors;
      const buyersPercent = total > 0 ? ((totalBuyers/total)*100).toFixed(1) : '0.0';
      const visitorsPercent = total > 0 ? ((totalVisitors/total)*100).toFixed(1) : '0.0';
  
      const monthlyBuyers = document.getElementById('monthly-buyers');
      const monthlyVisitors = document.getElementById('monthly-visitors');
      const monthlyBills = document.getElementById('monthly-bills');
      if(monthlyBuyers) monthlyBuyers.innerHTML = `نسبة المشترين في المدة: <span class="percent">${buyersPercent}%</span> (${totalBuyers} عميل)`;
      if(monthlyVisitors) monthlyVisitors.innerHTML = `نسبة غير المشترين في المدة: <span class="percent">${visitorsPercent}%</span> (${totalVisitors} عميل)`;
      if(monthlyBills) monthlyBills.textContent = `إجمالي الفواتير في المدة: ${totalBills}`;
    }
  
    // restore UI from storage (show last monthly totals if exist)
    function restoreUI(){
      // if there is a last saved daily entry, show it
      if(monthlyData && monthlyData.length){
        const last = monthlyData[monthlyData.length-1];
        const dailyShow = document.getElementById('daily-date-show');
        if(dailyShow) dailyShow.textContent = `📆 آخر تاريخ مخزن: ${last.date}`;
        // update monthly summary automatically (full range)
        const totalBuyers = monthlyData.reduce((s,r)=>s+(r.buyers||0),0);
        const totalVisitors = monthlyData.reduce((s,r)=>s+(r.visitors||0),0);
        const totalBills = monthlyData.reduce((s,r)=>s+(r.bills||0),0);
        const total = totalBuyers + totalVisitors;
        const buyersPercent = total>0 ? ((totalBuyers/total)*100).toFixed(1) : '0.0';
        const visitorsPercent = total>0 ? ((totalVisitors/total)*100).toFixed(1) : '0.0';
        const monthlyBuyers = document.getElementById('monthly-buyers');
        const monthlyVisitors = document.getElementById('monthly-visitors');
        const monthlyBills = document.getElementById('monthly-bills');
        if(monthlyBuyers) monthlyBuyers.innerHTML = `نسبة المشترين إجمالي: <span class="percent">${buyersPercent}%</span> (${totalBuyers} عميل)`;
        if(monthlyVisitors) monthlyVisitors.innerHTML = `نسبة غير المشترين إجمالي: <span class="percent">${visitorsPercent}%</span> (${totalVisitors} عميل)`;
        if(monthlyBills) monthlyBills.textContent = `إجمالي الفواتير: ${totalBills}`;
      }
    }
  
    // expose showMonthlyReport globally (if inline call used)
    window.showMonthlyReport = showMonthlyReport;
  
  })();

  






















  function clearStorage() {
    if (confirm("هل أنت متأكد إنك عايز تمسح كل البيانات المحفوظة؟ 😢")) {
      localStorage.clear();
      alert("✅ تم مسح كل البيانات من Local Storage");
      location.reload(); // يعيد تحميل الصفحة للتصفير الكامل
    }
  }
  function goToNextPage(){
    window.location.href = "./report.html";
}
