const amountInput = document.querySelector("#amount");
    const expenses = document.querySelector("#expenses");
    let total = 0
    const amounts = [];
    function appendExpenseItem(expense) {
      const item = document.createElement("li");
      item.dataset.category = expense.category;
      item.dataset.month = (expense.date ||"").slice(0, 7);
      const dateLabel = expense.date || "未记录日期";
      item.textContent = `${dateLabel} · ${expense.category} · ${expense.amount.toFixed(2)} 元`;
      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.textContent = "删除";
      deleteButton.addEventListener("click",() =>{
        const index = amounts.indexOf(expense);
        amounts.splice(index, 1);
        total -= expense.amount;
        item.remove();
        updateSummary();
        saveExpenses();
      });
      item.append(" ",deleteButton);
      expenses.append(item);
      applyCategoryFilter();
    }
    function saveExpenses(){
      localStorage.setItem("expense-practice",JSON.stringify(amounts));
    }
    function totalByCategory(category) {
      let subtotal = 0;
      for (const expense of amounts) {if(expense.category === category){subtotal += expense.amount;
      }}return subtotal;
    }
    function applyCategoryFilter() {
  const selectedCategory = document.querySelector("#category-filter").value;
  const selectedMonth = document.querySelector("#month-filter").value;

  for (const item of expenses.children) {
    const matchesCategory =
      selectedCategory === "all" || item.dataset.category === selectedCategory;
    const matchesMonth =
      selectedMonth === "" || item.dataset.month === selectedMonth;

    item.hidden = !(matchesCategory && matchesMonth);
     }
    }
     function updateMonthTotal() {
  const selectedMonth = document.querySelector("#month-filter").value;
  const monthTotal = document.querySelector("#month-total");

  if (selectedMonth === "") {
    monthTotal.textContent = "请选择月份查看月度支出。";
    return;
  }

  let subtotal = 0;

  for (const expense of amounts) {
    const expenseMonth = (expense.date || "").slice(0, 7);

    if (expenseMonth === selectedMonth) {
      subtotal += expense.amount;
    }
  }

  monthTotal.textContent = `${selectedMonth} 支出：${subtotal.toFixed(2)} 元`;
}
    function updateSummary(){
      document.querySelector("#total").textContent = `合计 ${total.toFixed(2)}元`;
      document.querySelector("#count").textContent = `共 ${amounts.length}笔支出`
      const meals = totalByCategory("餐饮");
      const transport = totalByCategory("交通");
      const shopping = totalByCategory("购物");
      document.querySelector("#category-totals").textContent = `餐饮 ${meals.toFixed(2)}元·
      交通${transport.toFixed(2)}元·
      购物${shopping.toFixed(2)}元`;
        updateMonthTotal();
    }
      document.querySelector("#expense-form").addEventListener("submit", (event) =>
      {
        event.preventDefault();
    const amount = amountInput.valueAsNumber;
    const amountError = document.querySelector("#amount-error");
    if (amountInput.value ===""){amountError.textContent = "请输入金额。";
      return;
    }
    if (!amountInput.checkValidity() ||
  !Number.isFinite(amount)){
    amountError.textContent = "金额最少为0.01元，最多保留两位小数。";
    return;
  }
    amountError.textContent = "";
    const category =
      document.querySelector("#category").value;
    const dateInput = document.querySelector("#expense-date");

    if (!dateInput.value) {
  amountError.textContent = "请选择支出日期。";
  dateInput.focus();
  return;
  }

    const expense = { amount, category, date: dateInput.value };
      appendExpenseItem(expense);
    
      amounts.push(expense);
      total += amount;
      updateSummary(); 
      saveExpenses();
      amountInput.value = "";
     });
     document.querySelector("#undo").addEventListener("click", () => {
     if (amounts.length === 0) return;

    const lastExpense = amounts.pop();
     total -= lastExpense.amount;
      expenses.lastElementChild.remove();
      updateSummary();
      saveExpenses();
      });
    const savedExpenses = localStorage.getItem("expense-practice");
    if (savedExpenses !== null){for (const expense of JSON.parse(savedExpenses)){amounts.push(expense);
      total += expense.amount;
      appendExpenseItem(expense);
    }
  }
  updateSummary();
  document.querySelector("#category-filter")
  .addEventListener("change",applyCategoryFilter);
  document.querySelector("#month-filter").addEventListener("change", () => {
  applyCategoryFilter();
  updateMonthTotal();
});