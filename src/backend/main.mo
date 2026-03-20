import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type Question = {
    text : Text;
    codeSnippet : ?Text;
    options : [Text];
    correctIndex : Nat;
    category : Text;
  };

  type LeaderboardEntry = {
    name : Text;
    score : Nat;
    penalties : Nat;
    timestamp : Int;
  };

  module LeaderboardEntry {
    public func compare(a : LeaderboardEntry, b : LeaderboardEntry) : Order.Order {
      if (a.score > b.score) { #less } else if (a.score < b.score) { #greater } else { #equal };
    };
  };

  let questions : [Question] = [
    // Add 20 questions here (example questions provided)
    {
      text = "What is the size of an int in C?";
      codeSnippet = null;
      options = ["2 bytes", "4 bytes", "Depends on the system", "8 bytes"];
      correctIndex = 2;
      category = "Data Types";
    },
    {
      text = "Which statement is correct for function declaration in C?";
      codeSnippet = null;
      options = [
        "Function must have a return type",
        "Function body is required for declaration",
        "Function name is optional",
        "Parameters must always be declared"
      ];
      correctIndex = 0;
      category = "Functions";
    },
    {
      text = "What will be the output of the following code?";
      codeSnippet = ?("printf(\"%d\", (5 == 5));");
      options = ["5", "0", "1", "True"];
      correctIndex = 2;
      category = "Operators";
    },
    {
      text = "Which keyword is used for dynamic memory allocation in C?";
      codeSnippet = null;
      options = ["alloc", "malloc", "new", "allocate"];
      correctIndex = 1;
      category = "Memory Management";
    },
    {
      text = "What does the 'const' keyword indicate in C?";
      codeSnippet = null;
      options = [
        "Variable is a constant value",
        "Variable is global",
        "Variable is static",
        "Variable is private"
      ];
      correctIndex = 0;
      category = "Keywords";
    },
    {
      text = "What is the output of 'printf(\"%s\", \"Hello World!\");'?";
      codeSnippet = null;
      options = ["Hello World!", "%s", "Error", "Nothing"];
      correctIndex = 0;
      category = "Input/Output";
    },
    {
      text = "Which loop will always execute at least once?";
      codeSnippet = null;
      options = ["for loop", "while loop", "do-while loop", "switch case"];
      correctIndex = 2;
      category = "Control Structures";
    },
    {
      text = "What is the correct way to declare an array of 10 integers?";
      codeSnippet = null;
      options = [
        "int array[10];",
        "array int[10];",
        "int array(10);",
        "array[10] int;"
      ];
      correctIndex = 0;
      category = "Arrays";
    },
    {
      text = "Which of the following is not a valid variable name in C?";
      codeSnippet = null;
      options = ["myVar", "2ndVar", "_var", "var2"];
      correctIndex = 1;
      category = "Variables";
    },
    {
      text = "What will be the output if 'x = 5 / 2;'?";
      codeSnippet = null;
      options = ["2.5", "2", "2.0", "Error"];
      correctIndex = 1;
      category = "Operators";
    },
    // Add more questions...
  ];

  let leaderboard = Map.empty<Text, LeaderboardEntry>();

  public query ({ caller }) func getQuestions() : async [Question] {
    questions;
  };

  public shared ({ caller }) func submitScore(name : Text, score : Nat, penalties : Nat) : async () {
    let entry : LeaderboardEntry = {
      name;
      score;
      penalties;
      timestamp = Time.now();
    };
    leaderboard.add(name, entry);
  };

  public query ({ caller }) func getLeaderboard() : async [LeaderboardEntry] {
    leaderboard.values().toArray().sort().sliceToArray(0, if (20 < leaderboard.size()) { 20 } else { leaderboard.size() });
  };

  public shared ({ caller }) func resetLeaderboard(password : Text) : async () {
    if (password != "admin_password") {
      Runtime.trap("Unauthorized. Incorrect password.");
    };
    leaderboard.clear();
  };
};
