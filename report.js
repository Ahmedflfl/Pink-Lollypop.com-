function calculate() {

    let target = parseFloat(document.getElementById("target").value) || 0;

    if (target === 0) {
        alert("من فضلك ادخل قيمة التارجت");
        return;
    }

    function getValue(id){
        return parseFloat(document.getElementById(id).value) || 0;
    }

    // الأقسام
    let fashion_ram = getValue("fashion_ram");
    let fashion_new = getValue("fashion_new");
    let fashion_old = getValue("fashion_old");

    let pajama_new = getValue("pajama_new");
    let pajama_old = getValue("pajama_old");
    let pajama_kids = getValue("pajama_kids");

    let shoes_sales = getValue("shoes_sales");
    let nb_clothes = getValue("nb_clothes");
    let nb_juvenile = getValue("nb_juvenile");
    let egyptnew = getValue("egyptnew");
    let other_sales = getValue("other_sales");

    // التجميع
    let fashion_total = fashion_ram + fashion_new + fashion_old;
    let pajama_total = pajama_new + pajama_old + pajama_kids;
    let nb_total = nb_clothes + nb_juvenile;

    let total = fashion_total + pajama_total + shoes_sales + nb_total + egyptnew + other_sales;

    let percentTarget = ((total / target) * 100).toFixed(2);

    let resultHTML = `
        <h3>📌 النتيجة النهائية</h3>
        إجمالي البيع: ${total.toFixed(2)} جنيه <br>
        نسبة تحقيق التارجت: ${percentTarget}% <br><br>

        <strong>🔵 Fashion Total:</strong> ${((fashion_total/target)*100).toFixed(2)}% <br>
        <strong>🟢 Pajama Total:</strong> ${((pajama_total/target)*100).toFixed(2)}% <br>
        <strong>🟣 NB Total:</strong> ${((nb_total/target)*100).toFixed(2)}% <br>
        <strong>👟 Shoes:</strong> ${((shoes_sales/target)*100).toFixed(2)}% <br>
        <strong>🇪🇬 EgyptNew:</strong> ${((egyptnew/target)*100).toFixed(2)}% <br>
        <strong>📦 Other:</strong> ${((other_sales/target)*100).toFixed(2)}%
    `;

    document.getElementById("result").innerHTML = resultHTML;
}

function resetFields(){
    document.querySelectorAll("input").forEach(input => input.value = 0);
    document.getElementById("result").innerHTML = "";
}
