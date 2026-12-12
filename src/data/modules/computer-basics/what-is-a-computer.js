export default {
  title: 'What is a computer?',
  codeTitle: 'A school shop bill',
  diagramTitle: 'How a bill is calculated',
  example:
    'At the school shop, Mina buys 3 notebooks. Each one costs 20 rupees. The shopkeeper enters the numbers. The screen shows 60 rupees. How did the machine find the total?',
  what: 'A computer is a machine that follows instructions to work with information. Information such as a price or a name is called data. A list of instructions a computer can run is called a program.',
  why: 'One bill is easy to work out on paper. Now imagine a line of 100 students. A computer can use the same steps for each bill, quickly and consistently. It can also save each sale so the shopkeeper can count the day’s sales later.',
  how: 'Think of the shopkeeper writing numbers on a slip, doing the sum, and handing back the bill. A computer does these jobs too.',
  diagram: [
    {
      title: 'Input',
      text: 'The facts that go in. Here they are 3 notebooks and 20 rupees each.',
    },
    {
      title: 'Process',
      text: 'The work on those facts. Multiply 3 by 20 to find the bill.',
    },
    {
      title: 'Output',
      text: 'The result that comes out. The screen shows 60.',
    },
  ],
  memory:
    'A desk holds the bill you are working on. A cupboard keeps old bills. A computer has a similar pair. Its working memory, often called RAM, holds data while it runs. Storage keeps saved data after the power is off. A processor is the part that carries out the instructions.',
  codeIntro:
    'Pretend you are writing the shopkeeper’s steps on a card. Code is a set of instructions written in a language a computer can run. Java is one such language. This program has the two shop numbers written inside it.',
  filename: 'ShopBill.java',
  code: [
    'void main() {',
    '    int notebooks = 3;',
    '    int price = 20;',
    '    int total = notebooks * price;',
    '    IO.println(total);',
    '}',
  ],
  explanation: [
    'Start a named group of steps, called a method. Java starts here because its name is main. The empty parentheses mean this method takes no values from its caller. The word void means it gives no value back. The opening brace starts its steps.',
    'Make a named place for a value, called a variable. Its name is notebooks. The word int means it holds a whole number in Java’s allowed range. The equals sign puts 3 in it. The semicolon ends this instruction.',
    'Make another whole-number variable called price. Put 20 in it. This is the price of one notebook in rupees.',
    'The star means multiply. Java first works out 3 times 20. It then puts the result, 60, in a variable called total.',
    'IO is a built-in Java helper for input and output. The dot selects its println method. The name means “print a line.” The value inside the parentheses is what it shows. It prints 60 and moves to a new line.',
    'The closing brace ends the main method. All its steps are now finished.',
  ],
  output: '60',
  run: 'Install the Java Development Kit (JDK) for Java 25. This is the set of tools for running and building Java programs. Save the code in a plain text file named ShopBill.java. Open a terminal, a window where you type commands, in the folder holding the file. Type java ShopBill.java and press Enter. The number appears in that window.',
  kitUrl: 'https://jdk.java.net/archive/',
  legacy:
    'Think of a blank bill form and a bill made from that form. A class is a plan that groups data and steps. An object is one item made from a class. In Java 17, a beginner program usually puts its steps inside a named class. Its starting line is often public static void main(String[] args). Here, public lets other code reach the method. Static lets Java run it without making an object of that class. String[] args holds the words supplied when starting the program. Java 25 also accepts this older form.',
  mistakes: [
    [
      'Adding the numbers',
      'Three notebooks at 20 rupees each means 20 + 20 + 20. Use 3 * 20. Adding 3 + 20 would give 23.',
    ],
    [
      'Expecting the machine to spot a wrong price',
      'If you give it 200 instead of 20, it will print 600. Check the facts going in as well as the steps.',
    ],
    [
      'Thinking a printed bill is saved',
      'Showing 60 on a screen does not keep a sales record. The program would need a separate instruction to save the sale.',
    ],
    [
      'Using the short program on Java 17',
      'This example uses the compact program form and IO helper from Java 25. Type java --version in the terminal to check your version.',
    ],
  ],
  interview: [
    [
      'Easy',
      'What does a computer do?',
      'It takes in data, follows instructions to work on it, and can give a result or save it. At the shop, it takes a count and a price and works out a total.',
    ],
    [
      'Medium',
      'How is working memory different from storage?',
      'Working memory holds values the processor needs now. Ordinary RAM loses its contents when power goes off. Storage, such as a drive, keeps saved bills after the computer is switched off.',
    ],
    [
      'Hard',
      'Two bills both show 60. Does that prove the shop program is correct?',
      'No. A broken program could print 60 every time. Try 2 notebooks at 20 and expect 40. Try 0 notebooks and expect 0. Also try a different price. These checks can reveal mistakes, although a few correct results cannot prove every case.',
    ],
  ],
  quiz: [
    {
      question: 'At the shop, which pair is the input for one bill?',
      choices: [
        'The screen and the printer',
        'The number of notebooks and the price of one',
        'The total and the receipt',
      ],
      answer: 1,
      reason:
        'The count and the price are the facts used to work out the bill.',
    },
    {
      question: 'What is a program?',
      choices: [
        'A list of instructions a computer can run',
        'A place that stores old receipts',
        'The glass part of a screen',
      ],
      answer: 0,
      reason: 'A program tells the machine which steps to carry out.',
    },
    {
      question: 'Which step is processing?',
      choices: [
        'Typing the price',
        'Showing the answer',
        'Multiplying the count by the price',
      ],
      answer: 2,
      reason:
        'Processing means doing work on the data. Here, the work is multiplication.',
    },
    {
      question:
        'What will the example print if notebooks is 4 and price is 20?',
      choices: ['24', '80', '420'],
      answer: 1,
      reason: 'The star multiplies. Four groups of 20 make 80.',
    },
    {
      question:
        'Where should the shop save a bill to read it tomorrow after a shutdown?',
      choices: [
        'Only in ordinary RAM',
        'Only on the screen',
        'In storage, such as a file on a drive',
      ],
      answer: 2,
      reason: 'Storage keeps saved data after the power is off.',
    },
  ],
  practice: {
    title: 'Make a pencil bill',
    intro:
      'A student buys 5 pencils. Each pencil costs 4 rupees. Help the shopkeeper check the bill.',
    steps: [
      'On paper or in the notes box, name the two inputs, the processing step, and the output you expect.',
      'Copy the notebook program. Rename notebooks to pencils everywhere it appears. Set the count to 5 and the price to 4. Run the program and compare the result with your guess.',
      'Change the count to 0. Guess the result and run the program again. Explain why the result changed.',
    ],
    solution:
      'The inputs are 5 and 4. The processing step is 5 * 4. The output is 20. With 0 pencils, the output is 0 because zero groups of 4 cost nothing.',
  },
  source: [
    'Java’s guide to your first program',
    'https://dev.java/learn/first-steps/using-ides/intellij-idea/',
  ],
}
