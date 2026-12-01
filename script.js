const amountInput = document.querySelector("#amount");
    const expenses = document.querySelector("#expenses");
    let total = 0
    const amounts = [];
    function appendExpenseItem(expense) {
      const item = document.createElement("li");
      item.dataset.category = expense.category;
      item.textContent = `${expense.category} · ${expense.amount.toFixed(2)} 元`;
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
    function applyCategoryFilter(){
      const selectedCategory = document.querySelector("#category-filter").value;
      for (const item of expenses.children){
        const shouldShow = selectedCategory === "all" ||
        item.dataset.category === selectedCategory;
        item.hidden = !shouldShow;
      }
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
    const expense = {amount, category};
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