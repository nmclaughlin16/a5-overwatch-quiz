# A5
## Authors
Names: [Nathan McLaughlin]

Emails: [namclaug@uci.edu]

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?

Angular.


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.

Start in the overwatch-quiz folder. Run "npm install". Then run "ng serve". Then open the localhost.


3. How long, in hours, did it take you to complete this assignment?

20 hours.


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.

https://overfast-api.tekrop.fr/#tag/Heroes/operation/get_hero
https://v17.angular.io/tutorial/tour-of-heroes/toh-pt0

For LLM, I gave queries about if my design made sense, and any bugs I encountered:

"For a class I'm in we must create either an app or a website which either fetches data from a public api, use a native device resource, or back up logged data to the device storage.
My idea was to make a website which would call the unofficial Overwatch api (Overfast). It would use the hero's name as a key, and get information about the hero (i.e. how much health they have, names of their abilities). Then the user would be quizzed on these questions. It could be there are four potential options, with only one of them being correct.
Does this project sound like a good idea. Per the requirements, it would have to be built with Angular."
"Is there a template I would use [for Angular]?"
" When I update the html file, the localhost does not seem to respond? I saved the html file, reloaded localhost, reran ng serve, but the localhost 4200 still does not update."
"Before we start though, I want to discuss how each question, and the four options will be choosen. I think we can have the template for a few questions, and then randomly select a hero name for a specific question. The stat for that hero will be the correct answer. However, for the three false options, we can use the stats of other heroes from the same template, given that they are not the same as the correct answer. What do you think of this strategy?"


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?

None.


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

10/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

I used the unique font of Oxanium from Google Fonts for the buttons and headers in my project. I used the color 
scheme of black and orange on all of the pages, since those are the colors of Overwatch. For my other CSS property, 
I gave the buttons an orange background with black test. However, if the background color of the button would switch
to red or green (depending on if it was the correct answer) with white text if clicked on.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.

Each question in the results section uses a re-usable component. The component takes in the question, the correct answer, and
the user's answer as input. Then it fills in the information based on the data from that question for each of the ten questions.


9. pages.

The user starts on the home page, and can click "Start Quiz" to take them to the questions page. After each quiz question, they can click "Next", which takes them to the next question page. At the end of the quiz, they can click the "See Results" button, which takes them to the results page. On the results page, they can choose to go back to the home page.


10. interactive feature(s).

The user can click on one of the four options, and gets feedback if their response was correct or incorrect. If their response
was incorrect, the system gives the correct answer. At the end of the quiz, the system gives the user their results, both for each
question, and their overall total number of correct responses.


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

My app implements the Fetch Data from a Public API feature. The app calls the Overfast API, which is the un-official Overwatch
API. It first collects a list of heroes from the API. Then, using the hero name as a key, it finds out specific information about
that hero, such as their age, or their portrait, which is then used to ask questions. Without the API call, my app would not be 
able to function, since there would be no way to get the information to form the Overwatch related questions.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

My app demonstrates the Responsive design principle. This principle mattered for this app specifically, since if I were a user of
this app, I could see myself playing on both my computer and my phone. Thus, it was important to have a responsive design. The principle is demonstrated in my app's functionality, since the app adjusts the user's viewing experience based on the user's
device. A laptop and a phone are provided with two different layouts which ensure that the user's view looks nice.