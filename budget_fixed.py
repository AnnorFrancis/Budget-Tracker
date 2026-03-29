balance = 0.0

def get_amount(prompt):
    while True:
        try:
            return float(input(prompt))
        except ValueError:
            print("Invalid amount. Please enter a number.")

while True:
    print("\n===== Personal Budget Tracker =====")
    print("1. Add Income")
    print("2. Add Expense")
    print("3. View Balance")
    print("4. Quit")
    choice = input("Choose an option (1-4): ")

    if choice == "1":
        description = input("Income description: ")
        amount = get_amount("Amount: ")
        balance += amount
        print(f"Added income: {description} - ${amount:.2f}")

    elif choice == "2":
        description = input("Expense description: ")
        amount = get_amount("Amount: ")
        balance -= amount
        print(f"Added expense: {description} - ${amount:.2f}")

    elif choice == "3":
        print(f"\nCurrent balance: ${balance:.2f}")
        if balance < 0:
            print("Warning: You are in debt!")
        elif balance == 0:
            print("Your balance is zero.")
        else:
            print("You have a positive balance.")
    elif choice == "4":
        print("Exiting Personal Budget Tracker. Goodbye!")
        break
    else:
        print("Invalid option. Please choose a number between 1 and 4.")
