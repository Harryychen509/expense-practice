
class Expense:
    def __init__(self, amount,category):
        self.amount = amount
        self.category = category
    def belongs_to(self, category):
        return self.category == category
lunch = Expense(35, "meals")
subway = Expense(5, "transportation")
coffee = Expense(18, "meals")
print(coffee.belongs_to("transportation")) #False
print(lunch.belongs_to("meals")) # True
print(subway.belongs_to("meals")) # False 
def total_by_category(expenses, category):
    total = 0
    for expense in expenses:
        if expense.belongs_to(category):
           total += expense.amount
    return total
expenses = [lunch, subway, coffee]
print(total_by_category(expenses, "meals"))
print(total_by_category(expenses, "transportation"))
print(total_by_category(expenses, "shopping"))