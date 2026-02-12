# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim. 

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content). 

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**
This means that multiple lines of code can be executed at the same time. It is important to execute code asynchronously because when fetching data you might not want to be able to access our other code while `fetch()` is getting the data.

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**
`GET` is a method where you send a request to a server to get or receive information. `POST` is a method where you send a request to send information. A example for `GET` is when you want to receive use a API for data for a website, so you use `fetch()` that automatically usee's `GET` which sends a request to receive the data. An example for `POST` is when someone fills out a form on your website and you want to send the data to a server you use `POST` to send a request to send. 

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**
Vite is a application that allows us to host all our files in a development server to serve files over `https://` to avoid CORS errors since we are dealing with ESmodules now. I think there are other alternative applications and I think that you can also host your own servers. 



