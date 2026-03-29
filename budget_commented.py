# balance starts at zero dollars
balance = 0.0

# This function asks user for an amount safely.
# It keeps asking until user enters a valid number (like 10.5 or 100).
def get_amount(prompt):
    while True:  # Loop forever until we return a good value
        try:  # Try to do this code
            # input() gets text from user, float() turns it into a decimal number
            return float(input(prompt))
        except ValueError:  # If float() fails (not a number), catch the error
            print("Invalid amount. Please enter a number.")

# Main program loop - runs menu until quit
while True:  # Infinite loop, keeps showing menu
    print("\n===== Personal Budget Tracker =====")
    print("1. Add Income")
    print("2. Add Expense")
    print("3. View Balance")
    print("4. Quit")
    # input() gets user's menu choice as text
    choice = input("Choose an option (1-4): ")

    if choice == "1":  # If user chose 1
        description = input("Income description: ")  # Get text name
        amount = get_amount("Amount: ")  # Get safe number
        balance += amount  # Add to balance (+= means balance = balance + amount)
        # f-string: {} inserts variables, :.2f shows 2 decimals
        print(f"Added income: {description} - ${amount:.2f}")

    elif choice == "2":  # Else-if user chose 2
        description = input("Expense description: ")
        amount = get_amount("Amount: ")
        balance -= amount  # Subtract from balance (-= means balance = balance - amount)
        print(f"Added expense: {description} - ${amount:.2f}")

    elif choice == "3":  # Show balance
        print(f"\nCurrent balance: ${balance:.2f}")
        if balance < 0:  # If negative
            print("Warning: You are in debt!")
        elif balance == 0:  # If exactly zero
            print("Your balance is zero.")
        else:  # If positive
            print("You have a positive balance.")

    elif choice == "4":  # Quit
        print("Exiting Personal Budget Tracker. Goodbye!")
        break  # Exit the while loop, end program

    else:  # Any other input
        print("Invalid option. Please choose a number between 1 and 4.")
