# QuizApp

For this assignment you will create a React Native Quiz app. Below are some screenshots and requirements for the app. You are expected to create an app based on the screenshots below:

![Status Bar](screenshots/Final.png)

While the example is a Geography Quiz, you may choose to make your quiz app about any topic you'd like. Maybe use this as a study help for a different class, for example.

## Requirements

1. Use React Native and Expo

1. Updated color of the status bar and Title

   ![Status Bar](screenshots/StatusBar.png)

   You may choose any color for this title, ensure that the color is cohesive with the rest of the app.

1. Displays several possible quiz questions

   Remember, these can be any questions you'd like. Make sure they are all True/False questions.

1. Has a functioning True and False button
   The buttons should function and when the user presses the correct answer, a Toast should pop up with a success message:

   ![Toast](screenshots/Toast.png)

   Additionaly, when the correct answer is selected, the question changes to the next question

1. The app includes Next and Prev Buttons that will move to a different question in your questionBank. The next and previous buttons should seamlessly cycle through questions, i.e. if the next button is clicked at the end of your list, it moves the app back to the first question.

1. The Next and Prev buttons include the appropriate icons as shown.

   ![icons](screenshots/Icons.png)

1. The app supports landscape orientation:

   [Landscape](screenshots/Landscape.png)

   You should use the `ScreenOrientation` package from expo: [https://docs.expo.dev/versions/latest/sdk/screen-orientation/](https://docs.expo.dev/versions/latest/sdk/screen-orientation/)

1. The app has a Cheat button somewhere on the screen.

![Cheat Button](screenshots/cheatBtn.png)

When that button is pressed, it should take you to another screen like this:

![Cheat Screen](screenshots/cheatScreen.png)

Please use expo router to route to a new screen.

1. On the Cheat screen, clicking the "Show Answer" Button should show the true or false answer from the previous screen

![Answer Toast](screenshots/showAnswerToast.png)

1. By using the back button, the user should be able to go back to the quiz screen.

### Submit Your Code

To submit your code, push your changes to github and submit a link to your repo on canvas.

During class, I will scan your QR code and check
