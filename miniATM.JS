function atmSimulator(){
    let balance = 1000;
    let running = true;
    while (running) {
        console.log("\n ----ATM MENU ----");
        console.log("1. check balance");
        console.log("2. Deposit Money");
        console.log("3. Withdraw Money");
        console.log("4. Exit");

        let choice = prompt("Choose an option (1-4)");

        switch (choice){
            case "1":
                console.log(`Your balanceis $${balance}`);
                break;
                case "2":
                let deposit = Number(prompt("Enter deposit amount:"));
                balance += deposit;
                console.log(`You deposited $${deposit}. New balance: $${balance}`);
                break;
                case "3":
                    let withdraw = Number(prompt("Enter withdrawal amount:"));
                    if (withdraw <= balance){
                        balance -= withdraw;
                        console.log(`You withdrew $${withdraw}.Remaining balance: $${balance}`);

                    } else {
                        console.log("Insufficient balance!");
                    }
                    break;
                    case "4":
                        console.log("Thank you for using our ATM");
                        running =  false;
                        break;
                        default:
                            console.log("Invalid choice! try again.");

        }
    }
}